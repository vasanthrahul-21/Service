import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCTnjksDp6QvKQmFbT7-R8y96T3qMgfDJY",
  authDomain: "provider-e9f8b.firebaseapp.com",
  projectId: "provider-e9f8b",
  storageBucket: "provider-e9f8b.firebasestorage.app",
  messagingSenderId: "804789924920",
  appId: "1:804789924920:web:b783a6987da4f0e233e2cd",
  //measurementId: "G-P1YRHJMDY0"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
