import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, isSupported } from 'firebase/messaging';
import { getStorage } from 'firebase/storage';

// Demo Firebase configuration - Replace with your actual Firebase project config
const firebaseConfig = {
  apiKey: 'AIzaSyBkf07TZ_lA69j9LBAMcwOfOaXEdMZVUxI',
  authDomain: 'homescrew-b7b08.firebaseapp.com',
  projectId: 'homescrew-b7b08',
  storageBucket: 'homescrew-b7b08.firebasestorage.app',
  messagingSenderId: '351597022739',
  appId: '1:351597022739:web:87b4af5b45de99ec6b79e6',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Firebase Cloud Messaging and get a reference to the service
export const messaging = isSupported() ? getMessaging(app) : null;
export const storage = getStorage(app);

export const db = getFirestore(app);

export default app;
