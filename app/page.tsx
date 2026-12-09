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
    return <p className="p-8 text-navy/50 text-center animate-fade-in">Loading...</p>;
  }

  return (
    <main className="min-h-screen bg-cream p-8 animate-fade-in">
      <div className="mx-auto max-w-md">
        <h1 className="text-3xl font-bold text-navy">My Notes</h1>
        <p className="mt-2 text-navy/70">Signed in as {user.email}</p>
        <button
          className="mt-4 rounded-lg bg-white border border-sky px-4 py-2 text-navy font-medium hover:bg-cream active:bg-cream/80 hover-lift focus-ring transition-colors duration-200"
          onClick={() => signOut(auth)}
        >
          Sign out
        </button>
        <div className="mt-8 bg-white rounded-2xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow duration-300 p-6">
          <div className="space-y-5">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-navy mb-1.5">
                Title
              </label>
              <input
                id="title"
                className="w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-medium text-navy mb-1.5">
                Content
              </label>
              <textarea
                id="content"
                className="w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="image" className="block text-sm font-medium text-navy mb-1.5 focus-ring">
                Image (optional, max 5MB)
              </label>
              <input
                id="image"
                key={image ? "has-image" : "no-image"}
                className="block w-full text-sm"
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0] ?? null)}
              />
            </div>
            <button
              className="w-full rounded-lg bg-navy px-4 py-3 text-white font-medium hover:bg-sky active:bg-navy/90 hover-lift focus-ring disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-colors duration-200"
              onClick={handleAdd}
              disabled={saving}
            >
              {saving ? "Saving..." : "Add note"}
            </button>
            {error && <p className="text-sm text-red-700 text-center animate-shake">{error}</p>}
          </div>
        </div>
        {notesLoading ? (
          <p className="mt-6 text-sm text-navy/50 text-center animate-fade-in">Loading notes...</p>
        ) : notes.length === 0 ? (
          <p className="mt-6 text-sm text-navy/50 text-center animate-fade-in">
            No notes yet. Add your first one above.
          </p>
        ) : (
          <ul className="mt-6 max-w-md space-y-3 animate-fade-in">
            {notes.map((note) => (
              <NoteItem key={note.id} note={note} />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}