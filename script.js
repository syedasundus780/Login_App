// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyC7LA1sBm5lDOIiQ2BfEzUg0_CQTTzWJH4",
  authDomain: "myloginapp-d62fd.firebaseapp.com",
  projectId: "myloginapp-d62fd",
  storageBucket: "myloginapp-d62fd.appspot.com",
  messagingSenderId: "1042817266566",
  appId: "1:1042817266566:web:c3d4077dd1d65de4bab207",
  measurementId: "G-QSGG279FFQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// --- LOGIN ---
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Login successful!");
        window.location.href = "dashboard.html"; // or wherever you want to go
      })
      .catch((error) => {
        document.getElementById("login-error").innerText = error.message;
      });
  });
}

// --- SIGNUP ---
const signupForm = document.getElementById("signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Signup successful!");
        window.location.href = "index.html";
      })
      .catch((error) => {
        document.getElementById("signup-error").innerText = error.message;
      });
  });
}

// --- FORGOT PASSWORD ---
const forgotForm = document.getElementById("forgot-form");
if (forgotForm) {
  forgotForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("forgot-email").value;

    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("Password reset link sent to your email.");
        window.location.href = "index.html";
      })
      .catch((error) => {
        document.getElementById("forgot-error").innerText = error.message;
      });
  });
}
