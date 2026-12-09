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
     router.replace("/notes")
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
    <main className="min-h-screen flex items-center justify-center bg-cream px-4 animate-fade-in">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow duration-300 p-10">
        <h1 className="text-3xl font-semibold text-navy tracking-tight text-center animate-slide-up-fade">Login</h1>

        <p className="mt-2 text-sm text-navy/60 text-center">
          Current user: {loading ? "checking..." : user ? user.email : "none"}
        </p>

        <div className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-navy mb-1.5">
              Email
            </label>
            <input
              id="email"
              className="w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-navy mb-1.5">
              Password
            </label>
            <input
              id="password"
              className="w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
              type="password"
              placeholder="Password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              className="flex-1 rounded-lg bg-navy px-4 py-3 text-white font-medium hover:bg-sky active:bg-navy/90 hover-lift focus-ring disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-colors duration-200"
              onClick={handleSignIn}
            >
              Sign in
            </button>
            <button
              type="button"
              className="flex-1 rounded-lg bg-white border border-sky px-4 py-3 text-navy font-medium hover:bg-cream active:bg-cream/80 hover-lift focus-ring disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-colors duration-200"
              onClick={handleSignUp}
            >
              Sign up
            </button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-sky/30" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-navy/50">or</span>
            </div>
          </div>

          <button
            type="button"
            className="w-full rounded-lg border border-sky px-4 py-3 text-navy font-medium hover:bg-cream active:bg-cream/80 hover-lift focus-ring disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
            onClick={handleGoogle}
          >
            Continue with Google
          </button>

          {message && (
            <p className="mt-5 rounded-lg bg-cream border border-sky/30 px-4 py-3 text-sm text-navy text-center animate-fade-in">
              {message}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}