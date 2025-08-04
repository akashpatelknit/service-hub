import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';

import toast from 'react-hot-toast';
import { auth } from '../lib/firebase';

export const authService = {
  // Check if we're in demo mode
  isDemoMode() {
    return false;
  },

  // Sign in with email and password
  async signIn(email, password) {
    if (this.isDemoMode()) {
      // Demo mode - simulate successful login
      toast.success('Demo mode: Successfully signed in!');
      return {
        uid: 'demo-user-123',
        email: email,
        displayName: 'Demo Vendor',
        emailVerified: true,
        photoURL: null,
      };
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (!user.emailVerified) {
        throw new Error('Please verify your email before signing in');
      }

      toast.success('Successfully signed in!');
      const token = await auth.currentUser.getIdToken();
      localStorage.setItem('authToken', token);
      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        emailVerified: user.emailVerified,
        photoURL: user.photoURL,
      };
    } catch (error) {
      const message = this.getErrorMessage(error.code);
      toast.error(message);
      throw new Error(message);
    }
  },

  // Register with email and password
  async register(email, password, displayName) {
    if (this.isDemoMode()) {
      // Demo mode - simulate successful registration
      toast.success('Demo mode: Account created! Please check your email for verification.');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update profile with display name
      await updateProfile(user, { displayName });

      // Send verification email
      await this.sendVerificationEmail();

      toast.success('Account created! Please check your email for verification.');
    } catch (error) {
      const message = this.getErrorMessage(error.code);
      toast.error(message);
      throw new Error(message);
    }
  },

  // Send email verification
  async sendVerificationEmail() {
    try {
      const user = auth.currentUser;
      if (!user) {
        throw new Error('No user found');
      }

      await sendEmailVerification(user);
      toast.success('Verification email sent!');
    } catch (error) {
      const message = this.getErrorMessage(error.code);
      toast.error(message);
      throw new Error(message);
    }
  },

  // Send password reset email
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success('Password reset email sent!');
    } catch (error) {
      const message = this.getErrorMessage(error.code);
      toast.error(message);
      throw new Error(message);
    }
  },

  // Sign out
  async signOut() {
    try {
      await signOut(auth);
      localStorage.removeItem('authToken');
      toast.success('Successfully signed out!');
    } catch (error) {
      toast.error('Error signing out');
      throw error;
    }
  },

  // Get current user
  getCurrentUser() {
    return auth.currentUser;
  },

  // Subscribe to auth state changes
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        callback({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          emailVerified: user.emailVerified,
          photoURL: user.photoURL,
        });
      } else {
        callback(null);
      }
    });
  },

  // Get ID token
  async getIdToken() {
    try {
      const user = auth.currentUser;
      if (!user) return null;
      return await user.getIdToken();
    } catch (error) {
      console.error('Error getting ID token:', error);
      return null;
    }
  },

  // Get error message from Firebase error code
  getErrorMessage(errorCode) {
    switch (errorCode) {
      case 'auth/user-not-found':
        return 'No account found with this email address';
      case 'auth/wrong-password':
        return 'Incorrect password';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters';
      case 'auth/invalid-email':
        return 'Invalid email address';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please try again later';
      case 'auth/network-request-failed':
        return 'Network error. Please check your connection';
      case 'auth/invalid-credential':
        return 'Invalid email or password';
      case 'auth/user-disabled':
        return 'This account has been disabled';
      case 'auth/operation-not-allowed':
        return 'Operation not allowed. Please contact support';
      default:
        return 'An error occurred. Please try again';
    }
  },
};
