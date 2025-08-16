import { useState } from "react";
import { auth, googleProvider } from "../config/firebase";
import { createUserWithEmailAndPassword, signInWithPopup, signOut, deleteUser } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../config/firebase"; // Import Firestore if needed

// 🔹 type-only import
import type { UserCredential } from "firebase/auth";

const Auth = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const isLogin = async (email: string, password: string): Promise<void> => {
    try {
      const userCredential: UserCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user=userCredential.user;
      await setDoc(doc(db, "users", user.uid),{
        email: user.email, 
        password: password, // Note: Storing passwords in plain text is not secure. Use hashed passwords in production.
        createdAt: new Date(),
        isAdmin: false
      })
      console.log("User:", userCredential.user);
      alert("✅ Account created successfully!");
    } catch (e: unknown) {
      console.error(e);
      alert("❌ Something went wrong. Check console for details.");
    }
  };

  const signInWithGoogle = async (): Promise<void> => {
    try {
      const userCredential: UserCredential = await signInWithPopup(auth, googleProvider);
        const user=userCredential.user;
      await setDoc(doc(db, "users", user.uid),{
        email: user.email, 
        createdAt: new Date(),
        isAdmin: false
      })
      console.log("User:", userCredential.user);
      alert("✅ Signed in with Google successfully!");
    } catch (e: unknown) {
      console.error(e);
      alert("❌ Something went wrong. Check console for details.");
    }
  };

  const signOutUser = async (): Promise<void> => {
    try {
      await signOut(auth);
      alert("✅ Signed out successfully!");
    } catch (e: unknown) {
      console.error(e);
      alert("❌ Something went wrong. Check console for details.");
    }
  };

  const deleteAccount = async (): Promise<void> => {
    try {
      const user = auth.currentUser;
      if (user) {
        await deleteUser(user);
        alert("✅ Account deleted successfully!");
      } else {
        alert("❌ No user is currently signed in.");
      }
    } catch (e: unknown) {
      console.error(e);
      alert("❌ Something went wrong. Check console for details.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
          Create Account
        </h2>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />

          <button
            onClick={() => isLogin(email, password)}
            className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Sign Up
          </button>

          <button
            onClick={signInWithGoogle}
             className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Sign In With Google
          </button>

          <button
            onClick={signOutUser}
            className="w-full rounded-lg bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            Sign Out
          </button>
          
            <button
            onClick={deleteAccount}
            className="w-full rounded-lg bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
