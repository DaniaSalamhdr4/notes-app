"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignUp() {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      setMessage(`Account created: ${cred.user.email}`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unknown error");
    }
  }

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="text-2xl font-bold">Login</h1>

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

      <button
        className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
        onClick={handleSignUp}
      >
        Sign up
      </button>

      {message && <p className="mt-4 text-sm">{message}</p>}
    </main>
  );
}