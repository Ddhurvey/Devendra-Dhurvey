// Firebase Authentication Functions
import { 
  signInWithPopup, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  User 
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, googleProvider, db } from './config'

// Sign in with Google
export const signInWithGoogle = async () => {
  try {
    // Try popup first, fallback to redirect if blocked
    const result = await signInWithPopup(auth, googleProvider).catch(async (popupError) => {
      // If popup blocked, use redirect instead
      if (popupError.code === 'auth/popup-blocked') {
        console.log('Popup blocked, using redirect method...')
        const { signInWithRedirect } = await import('firebase/auth')
        await signInWithRedirect(auth, googleProvider)
        return null // Will redirect, no result needed
      }
      throw popupError
    })
    
    if (!result) return null // Redirect happened
    
    const user = result.user
    
    // Check if user exists in Firestore
    const userRef = doc(db, 'users', user.uid)
    const userSnap = await getDoc(userRef)
    
    if (!userSnap.exists()) {
      // Create new user document
      // Check if this is the first user (super admin)
      const usersSnapshot = await getDoc(doc(db, 'settings', 'userCount'))
      const isFirstUser = !usersSnapshot.exists() || usersSnapshot.data()?.count === 0
      
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        role: isFirstUser ? 'superadmin' : 'user',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      
      // Update user count
      await setDoc(doc(db, 'settings', 'userCount'), {
        count: (usersSnapshot.data()?.count || 0) + 1,
        updatedAt: serverTimestamp(),
      })
    }
    
    return user
  } catch (error) {
    console.error('Error signing in with Google:', error)
    throw error
  }
}

// Sign in with Email and Password
export const signInWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password)
    return result.user
  } catch (error) {
    console.error('Error signing in with email:', error)
    throw error
  }
}

// Sign up with Email and Password
export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password)
    const user = result.user
    
    // Update user profile with display name
    await updateProfile(user, { displayName })
    
    // Check if user exists in Firestore
    const userRef = doc(db, 'users', user.uid)
    const userSnap = await getDoc(userRef)
    
    if (!userSnap.exists()) {
      // Create new user document
      // Check if this is the first user (super admin)
      const usersSnapshot = await getDoc(doc(db, 'settings', 'userCount'))
      const isFirstUser = !usersSnapshot.exists() || usersSnapshot.data()?.count === 0
      
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: displayName,
        photoURL: user.photoURL,
        role: isFirstUser ? 'superadmin' : 'user',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      
      // Update user count
      await setDoc(doc(db, 'settings', 'userCount'), {
        count: (usersSnapshot.data()?.count || 0) + 1,
        updatedAt: serverTimestamp(),
      })
    }
    
    return user
  } catch (error) {
    console.error('Error signing up with email:', error)
    throw error
  }
}

// Reset Password
export const resetPassword = async (email: string) => {
  try {
    await sendPasswordResetEmail(auth, email)
  } catch (error) {
    console.error('Error sending password reset email:', error)
    throw error
  }
}

// Sign out
export const signOut = async () => {
  try {
    await firebaseSignOut(auth)
  } catch (error) {
    console.error('Error signing out:', error)
    throw error
  }
}

// Get current user
export const getCurrentUser = (): Promise<User | null> => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe()
      resolve(user)
    })
  })
}

// Check if user is admin
export const checkUserRole = async (uid: string): Promise<string> => {
  try {
    const userRef = doc(db, 'users', uid)
    const userSnap = await getDoc(userRef)
    
    if (userSnap.exists()) {
      return userSnap.data().role || 'user'
    }
    
    return 'user'
  } catch (error) {
    console.error('Error checking user role:', error)
    return 'user'
  }
}
