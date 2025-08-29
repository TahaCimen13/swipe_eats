import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCNn7gNZ2fer-w5QmDTLNUYpPQyqI0VBY8",
  authDomain: "swipeeats-e2d8a.firebaseapp.com",
  projectId: "swipeeats-e2d8a",
  storageBucket: "swipeeats-e2d8a.appspot.com",
  messagingSenderId: "709032903896",
  appId: "1:709032903896:web:0241506cdaae1ed11743ad",
  measurementId: "G-YHETSCYIKS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services - AsyncStorage'ı şimdilik kullanmayalım
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;