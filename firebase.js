
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDdckkGO3yGbSR6xRMqXWe6PQICljxn1K0",
  authDomain: "edubangla2.firebaseapp.com",
  projectId: "edubangla2",
  storageBucket: "edubangla2.firebasestorage.app",
  messagingSenderId: "1037059916268",
  appId: "1:1037059916268:web:093e12b3a559cb309400c9",
  measurementId: "G-0Z2WPJPP6N"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export {
  app,
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
};
