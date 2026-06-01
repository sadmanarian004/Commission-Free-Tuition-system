import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// 🔥 Firebase configuration (your real project)
const firebaseConfig = {
  apiKey: "AIzaSyAs1-SRLzrQb2Ax5brPRJ4QWUR-FXI8l_E",
  authDomain: "tutorconnect-92e8b.firebaseapp.com",
  projectId: "tutorconnect-92e8b",
  storageBucket: "tutorconnect-92e8b.firebasestorage.app",
  messagingSenderId: "444422075266",
  appId: "1:444422075266:web:1762ad678b1754a1b2159b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);