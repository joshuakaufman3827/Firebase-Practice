// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAHTcdVJY4jTOqN4P9xnPTIhdS4wEjz8Pw",
  authDomain: "fir-practice-79ba6.firebaseapp.com",
  projectId: "fir-practice-79ba6",
  storageBucket: "fir-practice-79ba6.firebasestorage.app",
  messagingSenderId: "943720179203",
  appId: "1:943720179203:web:53116415c994b704605036"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getAuth();