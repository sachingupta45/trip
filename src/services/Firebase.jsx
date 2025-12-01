// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDMk5l_jV8u-3JnGXFeLgL4akw76s2TZH8",
  authDomain: "aitrip-9bf59.firebaseapp.com",
  projectId: "aitrip-9bf59",
  storageBucket: "aitrip-9bf59.firebasestorage.app",
  messagingSenderId: "987991787328",
  appId: "1:987991787328:web:2b945f5d2c5be2a7e79ca5",
  measurementId: "G-2BH5SMZKP6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const db = getFirestore(app);
