// src/auth.js
import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

export async function createAccount(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log(" Account created:", userCredential.user);
    return userCredential.user;
  } catch (error) {
    console.error(" Error creating account:", error.message);
  }
}

export async function login(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log(" Logged in:", userCredential.user);
    return userCredential.user;
  } catch (error) {
    console.error(" Login error:", error.message);
  }
}

export async function logout() {
  try {
    await signOut(auth);
    console.log("Logged out successfully!");
  } catch (error) {
    console.error(" Logout error:", error.message);
  }
}
