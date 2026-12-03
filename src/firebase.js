import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAzViItHG4fkfVbrfT2iLakLQC-wxOph3g",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "gamified-coding-platform-ded31.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "gamified-coding-platform-ded31",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "gamified-coding-platform-ded31.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "28556292724",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:28556292724:web:4345bc657e7d9dc45b1721"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export { app, auth, googleProvider };
