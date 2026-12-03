import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { sendOTP, verifyOTP } from '../utils/email.js';

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '30d',
  });
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  try {
    const { email, password, username, name } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name: name || username, // Use username as name if name is not provided
      email,
      password,
      username,
      points: 0
    });

    if (user) {
      const token = generateToken(user._id);

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        points: user.points,
        completedGames: user.completedGames || [],
        token
      });
    }
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for user email
    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user._id);

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        points: user.points,
        completedGames: user.completedGames || [],
        token
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Send OTP
// @route   POST /api/auth/send-otp
// @access  Public
export const sendOTPEmail = async (req, res) => {
  try {
    const { email } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Generate and send OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await sendOTP(email, otp);

    // Store OTP in user document
    user.otp = otp;
    user.otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    res.json({ message: 'OTP sent successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
// @access  Public
export const verifyOTPEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Find user and check OTP
    const user = await User.findOne({ email }).select('+otp +otpExpires');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Clear OTP
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      points: user.points,
      completedGames: user.completedGames || [],
      token
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'gamified-coding-platform-ded31';
const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts = { certs: null, expiresAt: 0 };

const getFirebasePublicCerts = async () => {
  if (cachedCerts.certs && Date.now() < cachedCerts.expiresAt) {
    return cachedCerts.certs;
  }

  const response = await fetch(FIREBASE_CERTS_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch Firebase public certificates');
  }

  const certs = await response.json();
  const cacheControl = response.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const ttlMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;
  cachedCerts = { certs, expiresAt: Date.now() + ttlMs };
  return certs;
};

const verifyFirebaseIdToken = async (idToken) => {
  const decodedHeader = jwt.decode(idToken, { complete: true });
  const kid = decodedHeader?.header?.kid;
  if (!kid) {
    throw new Error('Invalid Firebase ID token header');
  }

  let certs = await getFirebasePublicCerts();
  if (!certs[kid]) {
    cachedCerts.expiresAt = 0;
    certs = await getFirebasePublicCerts();
  }

  const cert = certs[kid];
  if (!cert) {
    throw new Error('Unknown Firebase key ID');
  }

  const verified = jwt.verify(idToken, cert, {
    algorithms: ['RS256'],
    audience: FIREBASE_PROJECT_ID,
    issuer: `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`,
  });

  if (!verified?.sub || !verified?.email) {
    throw new Error('Firebase token missing required user claims');
  }

  return verified;
};

const generateUniqueUsername = async (baseName, email) => {
  const raw = (baseName || email.split('@')[0] || 'coder')
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '')
    .slice(0, 18) || 'coder';

  let candidate = raw;
  let counter = 0;
  while (await User.exists({ username: candidate })) {
    counter += 1;
    candidate = `${raw}${counter}${Math.floor(Math.random() * 90 + 10)}`;
  }
  return candidate;
};

// @desc    Sign in / register with Google via Firebase ID token
// @route   POST /api/auth/google
// @access  Public
export const googleAuth = async (req, res) => {
  try {
    const { idToken } = req.body || {};
    if (!idToken) {
      return res.status(400).json({ message: 'Firebase ID token is required' });
    }

    const decoded = await verifyFirebaseIdToken(idToken);
    const { sub: googleId, email, name, picture } = decoded;
    const escapedEmail = email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    let user = await User.findOne({
      $or: [
        { googleId },
        { email: new RegExp(`^${escapedEmail}$`, 'i') }
      ]
    });

    if (user) {
      let dirty = false;
      if (!user.googleId) {
        user.googleId = googleId;
        dirty = true;
      }
      if (picture && !user.photoURL) {
        user.photoURL = picture;
        dirty = true;
      }
      if (dirty) {
        await user.save();
      }
    } else {
      const displayName = name || email.split('@')[0];
      const username = await generateUniqueUsername(displayName, email);
      user = await User.create({
        name: displayName,
        email,
        username,
        googleId,
        photoURL: picture || '',
        authProvider: 'google',
        points: 0,
      });
    }

    const token = generateToken(user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      points: user.points,
      completedGames: user.completedGames || [],
      photoURL: user.photoURL || picture || '',
      token,
    });
  } catch (error) {
    console.error('Google auth error:', error);
    res.status(401).json({ message: error.message || 'Google authentication failed' });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        points: user.points || 0,
        completedGames: user.completedGames || [],
        photoURL: user.photoURL || ''
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}; 