import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, RecaptchaVerifier } from "firebase/auth";

// 1. Load Firebase config exactly from frontend/.env
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// 2. Initialize Firebase App
const app = initializeApp(firebaseConfig);

// 3. Export Auth & Google Provider
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// 4. Correctly setup reCAPTCHA for Vite/Firebase V9+
export const setupRecaptcha = (containerId: string) => {
    if (!(window as any).recaptchaVerifier) {
        // v9+ Syntax: new RecaptchaVerifier(auth, containerId, parameters)
        (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
            size: "invisible",
            callback: () => {
                console.log("reCAPTCHA verified");
            },
        });
    }
    return (window as any).recaptchaVerifier;
};
