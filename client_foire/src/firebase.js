// Import Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCFmpQ-m-q_MXI-FUFaYIKBxj3qppX7HII",
  authDomain: "kingfoire.firebaseapp.com",
  projectId: "kingfoire",
  storageBucket: "kingfoire.firebasestorage.app",
  messagingSenderId: "390974484616",
  appId: "1:390974484616:web:4dbb2cd5f85f3f16d82f3d",
  measurementId: "G-6W84HRGCLW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Firestore database
export const db = getFirestore(app);
