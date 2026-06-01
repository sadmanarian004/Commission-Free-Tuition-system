import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// REGISTER
async function register() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const role = document.getElementById("role").value;

  if (!email || !password) { alert("Please fill in all fields."); return; }
  if (password.length < 6) { alert("Password must be at least 6 characters."); return; }

  const btn = document.querySelector("button");
  btn.disabled = true;
  btn.innerText = "Registering...";

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "users", userCred.user.uid), { email, role });
    alert("Registered successfully!");
    window.location.href = "login.html";
  } catch (error) {
    if (error.code === "auth/email-already-in-use") {
      alert("This email is already registered. Please login instead.");
    } else if (error.code === "auth/invalid-email") {
      alert("Invalid email address.");
    } else {
      alert("Registration failed: " + error.message);
    }
    btn.disabled = false;
    btn.innerText = "Register";
  }
}

// LOGIN — checks role and redirects accordingly
async function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) { alert("Please fill in all fields."); return; }

  const btn = document.querySelector("button");
  btn.disabled = true;
  btn.innerText = "Logging in...";

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);

    // Fetch role from Firestore
    const userDoc = await getDoc(doc(db, "users", userCred.user.uid));
    const role = userDoc.data().role;

    // Redirect based on role
    if (role === "tutor") {
      window.location.href = "tutor-dashboard.html";
    } else {
      window.location.href = "guardian-dashboard.html";
    }

  } catch (error) {
    if (error.code === "auth/user-not-found" || error.code === "auth/invalid-credential") {
      alert("Wrong email or password. Please try again.");
    } else if (error.code === "auth/wrong-password") {
      alert("Wrong password. Please try again.");
    } else {
      alert("Login failed: " + error.message);
    }
    btn.disabled = false;
    btn.innerText = "Login";
  }
}

window.register = register;
window.login = login;