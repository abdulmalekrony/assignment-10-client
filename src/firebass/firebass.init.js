// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDCXW8okS1u6jxYV1RFoXVGs_slMyBvb-Q",
  authDomain: "hobbyhub-app-f804c.firebaseapp.com",
  projectId: "hobbyhub-app-f804c",
  storageBucket: "hobbyhub-app-f804c.firebasestorage.app",
  messagingSenderId: "6940649639",
  appId: "1:6940649639:web:4e622a2d846c2c61afd382"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);