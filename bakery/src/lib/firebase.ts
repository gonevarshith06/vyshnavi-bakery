import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// ============================================================================
// FIREBASE CONFIGURATION
// Paste your Firebase config keys below. You can find these in your Firebase
// console under Project Settings > General > Your apps.
// ============================================================================
const firebaseConfig = {
  apiKey: "AIzaSyAjJARa7jk3lDm_BEzNtQSFuTo8eWtGnIQ",
  authDomain: "bakery-c0442.firebaseapp.com",
  projectId: "bakery-c0442",
  storageBucket: "bakery-c0442.firebasestorage.app",
  messagingSenderId: "417690624911",
  appId: "1:417690624911:web:0bf3e6f11cd757765c61fa",
  measurementId: "G-ZTKPQSN7WH"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Force the prompt selection on Google Sign In
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Check if Firebase is actually configured with user credentials
const isFirebaseConfigured = 
  firebaseConfig.apiKey !== undefined && 
  firebaseConfig.apiKey !== null && 
  firebaseConfig.apiKey !== "" && 
  firebaseConfig.apiKey !== "YOUR_API_KEY" && 
  !firebaseConfig.apiKey.startsWith("YOUR_");

export { app, auth, googleProvider, isFirebaseConfigured };
