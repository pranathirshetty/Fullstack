// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // 👈 THIS LINE was missing!!

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAXZYZW882uGA3bVL0G5DLpUjMR0AdyJds",
  authDomain: "fir-6216d.firebaseapp.com",
  projectId: "fir-6216d",
  storageBucket: "fir-6216d.firebasestorage.app",
  messagingSenderId: "233698021111",
  appId: "1:233698021111:web:623c96bb4359c8f7944df2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Export the auth instance
export { auth };
