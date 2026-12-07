"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return <p className="p-8">Loading...</p>;
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">My Notes</h1>
      <p className="mt-2">Signed in as {user.email}</p>
      <button
        className="mt-4 rounded bg-gray-600 px-4 py-2 text-white"
        onClick={() => signOut(auth)}
      >
        Sign out
      </button>
    </main>
  );
}