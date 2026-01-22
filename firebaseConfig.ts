
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA99ed5fdG4jazHIGWZhUbPaKfFw7e9e_s",
  authDomain: "webprodev-app.firebaseapp.com",
  projectId: "webprodev-app",
  storageBucket: "webprodev-app.firebasestorage.app",
  messagingSenderId: "196048903798",
  appId: "1:196048903798:web:ff558dfda4a6f128a5c957",
  measurementId: "G-28HSLB9J60"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exportamos los servicios para usarlos en el resto de la app
export const auth = getAuth(app);
export const db = getFirestore(app);

// Inicialización segura de Analytics (evita errores en entornos sin soporte)
export let analytics = null;
isSupported().then(supported => {
  if (supported) {
    analytics = getAnalytics(app);
  }
}).catch(console.error);
