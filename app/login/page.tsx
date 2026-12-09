"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";
import { NotebookPen, LogIn, UserPlus } from "lucide-react";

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
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="glass rounded-3xl p-8 w-full animate-scale-in">
          <div className="text-center mb-8">
            <div className="glass rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
              <NotebookPen className="w-6 h-6 text-navy" aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-bold text-navy">Welcome back</h1>
            <p className="mt-2 text-navy/60">Sign in to access your notes</p>
            <p className="mt-4 text-sm text-navy/50">
              Current user: {loading ? "checking..." : user ? user.email : "none"}
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-navy mb-1.5">
                Email
              </label>
              <input
                id="email"
                className="w-full rounded-xl bg-white/70 border border-white/80 px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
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
                className="w-full rounded-xl bg-white/70 border border-white/80 px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
                type="password"
                placeholder="Password (min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                className="flex-1 rounded-xl bg-navy px-4 py-3 text-white font-medium hover:bg-sky active:bg-navy/90 hover-lift focus-ring disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
                onClick={handleSignIn}
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                Sign in
              </button>
              <button
                type="button"
                className="flex-1 rounded-xl bg-white/50 border border-white/80 px-4 py-3 text-navy font-medium hover:bg-sky/10 hover:text-sky hover-lift focus-ring disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
                onClick={handleSignUp}
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                Sign up
              </button>
            </div>

            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 border-t border-white/60" />
              <span className="text-sm text-navy/50">or</span>
              <div className="flex-1 border-t border-white/60" />
            </div>

            <button
              type="button"
              className="w-full rounded-xl bg-white/50 border border-white/80 px-4 py-3 text-navy font-medium hover:bg-sky/10 hover:text-sky hover-lift focus-ring disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-colors duration-200"
              onClick={handleGoogle}
            >
              Continue with Google
            </button>

            {message && (
              <p className="mt-5 rounded-xl bg-white/60 border border-white/80 px-4 py-3 text-sm text-navy text-center animate-fade-in">
                {message}
              </p>
            )}
          </div>
        </div>
        <Link
          href="/"
          className="mt-6 block text-center text-sm text-navy/60 hover:text-sky transition-colors"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}