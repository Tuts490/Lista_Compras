import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDr5diY3HOF4tSFAUvgh-sI_LEzzi6Drxg",
  authDomain: "lista-compras-822c9.firebaseapp.com",
  projectId: "lista-compras-822c9",
  storageBucket: "lista-compras-822c9.firebasestorage.app",
  messagingSenderId: "264111890805",
  appId: "1:264111890805:web:71e977bbe13078e9fcb33c",
  measurementId: "G-1MDZTJ81B2"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);