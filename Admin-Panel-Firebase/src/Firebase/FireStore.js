// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC841SJCDHKtfEEKhcquSymDM832_sMWk4",
  authDomain: "adminpanel-56d1f.firebaseapp.com",
  projectId: "adminpanel-56d1f",
  storageBucket: "adminpanel-56d1f.firebasestorage.app",
  messagingSenderId: "7194756809",
  appId: "1:7194756809:web:f5760047d05b9f6940ef18"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);