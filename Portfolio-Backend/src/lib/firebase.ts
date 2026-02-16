// Firebase Configuration for Portfolio Platform
// Location: Backend Configuration

import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAnalytics } from 'firebase/analytics'

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyA0Xr1-4b_FXeGUKj-xvfrs6mK0JdO9EfM",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "dev-tech-07.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "dev-tech-07",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "dev-tech-07.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "184954442309",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:184954442309:web:1d5f6fdfeddbdb707c892c",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-0HNBGEM2TS"
}

// Initialize Firebase (singleton pattern)
let app
let auth
let db
let storage
let analytics

if (typeof window !== 'undefined') {
  // Client-side initialization
  if (!getApps().length) {
    app = initializeApp(firebaseConfig)
    auth = getAuth(app)
    db = getFirestore(app)
    storage = getStorage(app)
    
    // Analytics only works in browser
    if (typeof window !== 'undefined') {
      analytics = getAnalytics(app)
    }
  } else {
    app = getApps()[0]
    auth = getAuth(app)
    db = getFirestore(app)
    storage = getStorage(app)
    
    if (typeof window !== 'undefined') {
      analytics = getAnalytics(app)
    }
  }
}

export { app, auth, db, storage, analytics, firebaseConfig }
