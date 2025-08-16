// firebase.ts

// Firebase imports
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔹 Type-only imports (zaroori hai jab verbatimModuleSyntax true ho)
import type { FirebaseApp } from "firebase/app";
import type { Analytics } from "firebase/analytics";
import type { Auth } from "firebase/auth";

// Firebase config type (optional but good practice)
interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

// Your Firebase config
const firebaseConfig: FirebaseConfig = {
  apiKey: "AIzaSyAJj0vRYcfNGdOYzCKLHuTsKkzLoM_PiTs",
  authDomain: "book-store-7a66c.firebaseapp.com",
  projectId: "book-store-7a66c",
  storageBucket: "book-store-7a66c.firebasestorage.app",
  messagingSenderId: "615608671284",
  appId: "1:615608671284:web:6a5934f29287abcba67e61",
  measurementId: "G-3ZBWFW2ZTP"
};

// Initialize Firebase
const app: FirebaseApp = initializeApp(firebaseConfig);

// Firebase services
export const auth: Auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db=getFirestore(app);

// Analytics optional (avoid SSR errors in Vite/React)
export let analytics: Analytics | null = null;
isSupported().then((yes) => {
  if (yes) {
    analytics = getAnalytics(app);
  }
});

export default app;
