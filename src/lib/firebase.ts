// src/lib/firebase.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBQQbNT1KnpVjHEocwC4F0eL4-j6hQxENc",
  authDomain: "umkm-3ca4d.firebaseapp.com",
  projectId: "umkm-3ca4d",
  storageBucket: "umkm-3ca4d.firebasestorage.app",
  messagingSenderId: "906539855325",
  appId: "1:906539855325:web:762bdb547ad36bb9da1a34",
  measurementId: "G-MK1Z64VPL9"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);