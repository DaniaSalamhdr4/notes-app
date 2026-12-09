"use client";

import { useEffect , useState} from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";
import {addNote , subscribeToNotes, type  Note} from "@/lib/notes";
import NoteItem from "@/components/NoteItem";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [notesLoading, setNotesLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

async function handleAdd() {
  if (!user || !title.trim()) {
    setError("Please enter a title.");
    return;
  }
  if (image && image.size > 5 * 1024 * 1024) {
    setError("Image must be smaller than 5MB.");
    return;
  }

  setError("");
  setSaving(true);
  try {
    await addNote(user.uid, title, content, image);
    setTitle("");
    setContent("");
    setImage(null);
  } catch (e) {
    console.error(e);
    setError("Could not save the note. Please try again.");
  } finally {
    setSaving(false);
  }
}
  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeToNotes(user.uid, (list) => {
      setNotes(list);
      setNotesLoading(false);
    });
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
  <input
    key={image ? "has-image" : "no-image"}
    className="mt-2 block w-full text-sm"
    type="file"
    accept="image/*"
    onChange={(e) => setImage(e.target.files?.[0] ?? null)}
  />
    <button
      className="mt-2 rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      onClick={handleAdd}
      disabled={saving}
    >
      {saving ? "Saving..." : "Add note"}
    </button>
    {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
</div>
{notesLoading ? (
  <p className="mt-6 text-sm text-gray-500">Loading notes...</p>
) : notes.length === 0 ? (
  <p className="mt-6 text-sm text-gray-500">
    No notes yet. Add your first one above.
  </p>
) : (
  <ul className="mt-6 max-w-md space-y-2">
    {notes.map((note) => (
      <NoteItem key={note.id} note={note} />
    ))}
  </ul>
)}
    </main>
  );
}