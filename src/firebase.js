import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC3taASKZ26HbPFtTqa3wAyk1sBFM3kcD4",
  authDomain: "sportkonnectai-pwa.firebaseapp.com",
  projectId: "sportkonnectai-pwa",
  storageBucket: "sportkonnectai-pwa.appspot.com",
  messagingSenderId: "331531479492",
  appId: "1:331531479492:web:9895b4066aeb80de1adc91"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
