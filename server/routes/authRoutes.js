import express from 'express';
import {
  register,
  login,
  googleAuth,
  getProfile,
  sendOTPEmail,
  verifyOTPEmail
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleAuth);
router.post('/send-otp', sendOTPEmail);
router.post('/verify-otp', verifyOTPEmail);
router.get('/profile', protect, getProfile);

export default router; 