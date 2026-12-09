"use client";

import { useState , useEffect} from "react";
import { useRouter } from "next/navigation"; 
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!loading && user) {
      router.replace("/");
    }
  }, [loading, user, router]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function errorText(error: unknown) {
    return error instanceof Error ? error.message : "Unknown error";
  }

  async function handleSignUp() {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      setMessage(`Account created: ${cred.user.email}`);
    } catch (error) {
      setMessage(errorText(error));
    }
  }

  async function handleSignIn() {
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      setMessage(`Signed in: ${cred.user.email}`);
    } catch (error) {
      setMessage(errorText(error));
    }
  }
async function handleGoogle() {
  try {
    await signInWithPopup(auth, new GoogleAuthProvider());
  } catch (error) {
    setMessage(errorText(error));
  }
}

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="text-2xl font-bold">Login</h1>

      <p className="mt-2 text-sm">
        Current user: {loading ? "checking..." : user ? user.email : "none"}
      </p>

      <input
        className="mt-4 w-full rounded border p-2"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="mt-2 w-full rounded border p-2"
        type="password"
        placeholder="Password (min 6 chars)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

<div className="mt-4 flex gap-2">
  <button
    className="flex-1 rounded bg-green-600 px-4 py-2 text-white"
    onClick={handleSignIn}
  >
    Sign in
  </button>
  <button
    className="flex-1 rounded bg-blue-600 px-4 py-2 text-white"
    onClick={handleSignUp}
  >
    Sign up
  </button>
</div>

<div className="my-4 flex items-center gap-2 text-sm text-gray-500">
  <hr className="flex-1" />
  or
  <hr className="flex-1" />
</div>

<button
  className="w-full rounded border px-4 py-2"
  onClick={handleGoogle}
>
  Continue with Google
</button>
      {message && <p className="mt-4 text-sm">{message}</p>}
    </main>
  );
}