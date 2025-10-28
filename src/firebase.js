// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getAuth } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAnM6eZNiCaWIWcdoQCihUzdE8ELSxA2y4",
  authDomain: "netflix-clone-95ecc.firebaseapp.com",
  projectId: "netflix-clone-95ecc",
  storageBucket: "netflix-clone-95ecc.firebasestorage.app",
  messagingSenderId: "446088455229",
  appId: "1:446088455229:web:44ad2a355f37c87aaf7654",
  measurementId: "G-TWW3SZ4FV0",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user =res.user;
    await addDoc(collection(db,"user"),{
        uid:user.uid,
        name,
        authProvider : 'local',
        email,
    })
  } catch (error) {
    // console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "))
    
  }
};
const login = async(email,password)=>{
    try {
       await signInWithEmailAndPassword(auth,email,password);
    } catch (error) {
        // consol.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}
const logout =()=>{
    signOut(auth);
}
export{auth,db,login,signup,logout}