"use client";

import { useAuth } from "@/components/AuthProvider";

export default function UserBadge() {
  const { user, loading } = useAuth();

  if (loading) return <p>Checking...</p>;
  return <p>{user ? `Hello, ${user.email}` : "Not signed in"}</p>;
}