// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC7LA1sBm5lDOIiQ2BfEzUg0_CQTTzWJH4",
  authDomain: "myloginapp-d62fd.firebaseapp.com",
  projectId: "myloginapp-d62fd",
  storageBucket: "myloginapp-d62fd.appspot.com",
  messagingSenderId: "1042817266566",
  appId: "1:1042817266566:web:c3d4077dd1d65de4bab207",
  measurementId: "G-QSGG279FFQ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };
