// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries
// import { getAuth, GoogleAuthProvider } from "firebase/auth";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
//   authDomain: "chatcraft-26dce.firebaseapp.com",
//   projectId: "chatcraft-26dce",
//   storageBucket: "chatcraft-26dce.firebasestorage.app",
//   messagingSenderId: "743851219883",
//   appId: "1:743851219883:web:59e269a832f3843c8f10ee"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app)
// const provider = new GoogleAuthProvider()

// export {auth,provider}



import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "chatcraft-26dce.firebaseapp.com",
  projectId: "chatcraft-26dce",
  storageBucket: "chatcraft-26dce.firebasestorage.app",
  messagingSenderId: "743851219883",
  appId: "1:743851219883:web:59e269a832f3843c8f10ee",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {
  auth,
  provider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
};