// frontend/utils/authHelpers.js
import { auth } from "../lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

/** Sign up */
export async function signup(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user };
  } catch (err) {
    console.error("Signup Error:", err.message);
    return { error: err.message };
  }
}

/** Sign in */
export async function signin(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user };
  } catch (err) {
    console.error("Signin Error:", err.message);
    return { error: err.message };
  }
}

/** Helper to observe auth changes: returns unsubscribe */
export function checkAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

/** Hook to require auth and redirect to /signin if not */
export function useRequireAuth() {
  const [ready, setReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/signin");
      } else {
        setReady(true);
      }
    });
    return () => unsubscribe();
  }, [router]);

  return { ready };
}
