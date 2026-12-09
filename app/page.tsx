"use client";

import { useEffect , useState} from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";
import {addNote , subscribeToNotes, type  Note} from "@/lib/notes";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);

  async function handleAdd() {
    if (!user || !title.trim()) return;
    await addNote(user.uid, title, content);
   setTitle("");
   setContent("");
  }
  useEffect(() => {
  if (!user) return;
  const unsubscribe = subscribeToNotes(user.uid, setNotes);
  return () => unsubscribe();
}, [user]);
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
      <div className="mt-8 max-w-md">
  <input
    className="w-full rounded border p-2"
    placeholder="Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />
  <textarea
    className="mt-2 w-full rounded border p-2"
    placeholder="Content"
    value={content}
    onChange={(e) => setContent(e.target.value)}
  />
  <button
    className="mt-2 rounded bg-blue-600 px-4 py-2 text-white"
    onClick={handleAdd}
  >
    Add note
  </button>
</div>
<ul className="mt-6 max-w-md space-y-2">
  {notes.map((note) => (
    <li key={note.id} className="rounded border p-3">
      <h2 className="font-bold">{note.title}</h2>
      <p className="text-sm">{note.content}</p>
    </li>
  ))}
</ul>
    </main>
  );
}