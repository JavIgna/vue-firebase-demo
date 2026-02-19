// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBa8WSEW8AMFU36bC3pXytZbS8j8lH0t1k",
  authDomain: "vue-firebase-11197.firebaseapp.com",
  projectId: "vue-firebase-11197",
  storageBucket: "vue-firebase-11197.firebasestorage.app",
  messagingSenderId: "736752500947",
  appId: "1:736752500947:web:71b1f3be759e0994061426"
};

// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp);
export const auth = getAuth(firebaseApp);