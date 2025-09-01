// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "bro-ball",
  appId: "1:775029314385:web:e77b95215ea9a10cf77970",
  storageBucket: "bro-ball.firebasestorage.app",
  apiKey: "AIzaSyBWkdaprfqgx4KfokxXO9Qx6l4MkT3Pevg",
  authDomain: "bro-ball.firebaseapp.com",
  messagingSenderId: "775029314385",
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);


export { app, auth, db };
