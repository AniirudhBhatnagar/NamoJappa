import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Firebase configuration - NamoJappa Project
const firebaseConfig = {
  apiKey: "AIzaSyB-Ow3NTDNRNHXQ_EdoYDMCdKalweOg6yE",
  authDomain: "namojappa.firebaseapp.com",
  projectId: "namojappa",
  storageBucket: "namojappa.firebasestorage.app",
  messagingSenderId: "1034382835206",
  appId: "1:1034382835206:web:a9d941d6e40fbc92958d87",
  measurementId: "G-21RMV5XKB2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app; 