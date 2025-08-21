import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAzVjcBshymtPzpOB2cl6_f7mD0J8RiriY",
  authDomain: "pokebook-2de7a.firebaseapp.com",
  projectId: "pokebook-2de7a",
  storageBucket: "pokebook-2de7a.firebasestorage.app",
  messagingSenderId: "331632782385",
  appId: "1:331632782385:web:49abf7225df5e7b4237910"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);

export const loginWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);
