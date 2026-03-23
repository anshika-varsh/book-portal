// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD9t5D_bHyRH4Ql-Zz4i_4a3WHsmkCBuBM",
  authDomain: "job-portal-e7560.firebaseapp.com",
  projectId: "job-portal-e7560",
  storageBucket: "job-portal-e7560.firebasestorage.app",
  messagingSenderId: "695845034203",
  appId: "1:695845034203:web:a7d827319b62e178a654fe",
  measurementId: "G-W8C8MZ6FWV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);