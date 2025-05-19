import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDUSdmZOcpmNTgVjIc001DjknP--djXVPo",
  authDomain: "hobbyhub-62e32.firebaseapp.com",
  projectId: "hobbyhub-62e32",
  storageBucket: "hobbyhub-62e32.firebasestorage.app",
  messagingSenderId: "381829524670",
  appId: "1:381829524670:web:d06b93183ba20dcd9002ef"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// **Named exports (default export নাই)**
export { app, auth, googleProvider };
