// src/firebase/firebase.config.js
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDUSdmZOcpmNTgVjIc001DjknP--djXVPo",
  authDomain: "hobbyhub-62e32.firebaseapp.com",
  projectId: "hobbyhub-62e32",
  storageBucket: "hobbyhub-62e32.appspot.com",  
  messagingSenderId: "381829524670",
  appId: "1:381829524670:web:d06b93183ba20dcd9002ef"
};

 
const app = initializeApp(firebaseConfig);

 
export default app;
