// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAUE5bNjlGJVy7mPP2nx9Smk_6jBetfOg0",
  authDomain: "netflixgpt-f2d56.firebaseapp.com",
  projectId: "netflixgpt-f2d56",
  storageBucket: "netflixgpt-f2d56.firebasestorage.app",
  messagingSenderId: "249808875136",
  appId: "1:249808875136:web:6af2ee419eb8abcf7e0065",
  measurementId: "G-8W8HFKS3BT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth =getAuth();