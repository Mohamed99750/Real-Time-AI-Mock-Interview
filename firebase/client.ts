// Import the functions you need from the SDKs you need
import { initializeApp,getApps,getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {getFirestore} from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDXiW_HXR9OH0CXIVu46cwnlwFOjvTLNgY",
    authDomain: "prepwise-3ea32.firebaseapp.com",
    projectId: "prepwise-3ea32",
    storageBucket: "prepwise-3ea32.firebasestorage.app",
    messagingSenderId: "524300861772",
    appId: "1:524300861772:web:245de86dcf85aa9cbecfe9",
    measurementId: "G-DS8TRK3DHM"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);