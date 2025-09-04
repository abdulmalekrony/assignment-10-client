
import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../firebass/firebass.init";

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // merged auth + profile
  const [loading, setLoading] = useState(true);

  const googleSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signOutUser = () => {
    setLoading(true);
    return signOut(auth);
  };

  // helper to obtain current user's id token (for protected requests)
  const getIdToken = async () => {
    try {
      if (!auth.currentUser) return null;
      return await auth.currentUser.getIdToken();
    } catch (err) {
      console.error("getIdToken error:", err);
      return null;
    }
  };

  useEffect(() => {
    let mounted = true;

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      // run async fetch in an IIFE
      (async () => {
        try {
          if (!firebaseUser) {
            if (!mounted) return;
            setUser(null);
            setLoading(false);
            return;
          }

          // Basic fields from firebase user
          const baseUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || "",
            photoURL: firebaseUser.photoURL || "",
            providerId: firebaseUser.providerId || "",
          };

          // Fetch profile from backend to get stored fields (name, photoURL, phone, address)
          // Try query by email (backend should support GET /users?email=...)
          let profile = null;
          try {
            const url = `http://localhost:3000/users?email=${encodeURIComponent(firebaseUser.email)}`;
            const res = await fetch(url);
            if (res.ok) {
              const json = await res.json();
              // backend may return an array or a single object
              if (Array.isArray(json)) {
                profile = json.find((p) => p.email === firebaseUser.email) || null;
              } else {
                profile = json || null;
              }
            } else {
              // fallback: try getting all users and find the email (less efficient)
              const full = await fetch("http://localhost:3000/users");
              if (full.ok) {
                const arr = await full.json();
                profile = (Array.isArray(arr) && arr.find((p) => p.email === firebaseUser.email)) || null;
              }
            }
          } catch (err) {
            console.warn("Profile fetch failed, using firebase user only:", err);
          }

          // Merge data: prefer profile fields, then firebase fields
          const merged = {
            uid: baseUser.uid,
            email: baseUser.email,
            // prefer profile.name (your DB uses `name`), fallback to firebase displayName
            name: profile?.name || baseUser.displayName || "",
            // prefer profile.photoURL (your DB uses `photoURL`), fallback to firebase photoURL
            photoURL: profile?.photoURL || baseUser.photoURL || "",
            // optional profile fields
            phone: profile?.phone || "",
            address: profile?.address || "",
            // keep raw firebase object if needed
            firebase: {
              uid: firebaseUser.uid,
              providerId: firebaseUser.providerId,
            },
          };

          if (!mounted) return;
          setUser(merged);
        } catch (err) {
          console.error("onAuthStateChanged handler error:", err);
          if (!mounted) return;
          // fallback: set a minimal user from firebase (if present)
          if (auth.currentUser) {
            setUser({
              uid: auth.currentUser.uid,
              email: auth.currentUser.email,
              name: auth.currentUser.displayName || "",
              photoURL: auth.currentUser.photoURL || "",
            });
          } else {
            setUser(null);
          }
        } finally {
          if (!mounted) return;
          setLoading(false);
        }
      })();
    });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  const userInfo = {
    user,
    loading,
    createUser,
    signInUser,
    signOutUser,
    googleSignIn,
    getIdToken,
  };

  return <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
