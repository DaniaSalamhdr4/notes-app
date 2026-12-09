"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";
import { addNote, subscribeToNotes, type Note } from "@/lib/notes";
import NoteItem from "@/components/NoteItem";
import { LogOut, Plus, NotebookPen } from "lucide-react";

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
    <main className="min-h-screen py-12 px-4 animate-fade-in">
      <div className="mx-auto max-w-2xl">
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <h1 className="text-4xl font-bold text-navy">My Notes</h1>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
            <span className="glass rounded-full px-4 py-1.5 text-sm text-navy/70 whitespace-nowrap">
              {user.email}
            </span>
            <button
              onClick={() => signOut(auth)}
              className="flex items-center gap-2 glass rounded-full px-4 py-2 text-navy hover:bg-sky/10 hover:text-sky focus-ring transition-colors duration-200"
              aria-label="Sign out"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </header>

        <section className="glass rounded-3xl p-6" aria-labelledby="add-note-heading">
          <h2 id="add-note-heading" className="sr-only">Add a new note</h2>
          <div className="space-y-5">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-navy mb-1.5">
                Title
              </label>
              <input
                id="title"
                className="w-full rounded-xl bg-white/70 border border-white/80 px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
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
                className="w-full rounded-xl bg-white/70 border border-white/80 px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="image" className="block text-sm font-medium text-navy mb-1.5">
                Image (optional, max 5MB)
              </label>
              <input
                id="image"
                key={image ? "has-image" : "no-image"}
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                className="file:rounded-full file:border-0 file:bg-white/70 file:px-4 file:py-2 file:text-navy hover:file:bg-sky/10 transition-colors"
              />
            </div>
            <button
              className="w-full rounded-xl bg-navy px-6 py-3 text-white font-medium hover:bg-sky active:bg-navy/90 hover-lift focus-ring disabled:opacity-50 disabled:hover:translate-y-0 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
              onClick={handleAdd}
              disabled={saving}
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
              {saving ? "Saving..." : "Add note"}
            </button>
            {error && <p className="text-sm text-red-700 text-center animate-shake">{error}</p>}
          </div>
        </section>

        {notesLoading ? (
          <div className="mt-8 text-center animate-fade-in">
            <NotebookPen className="w-12 h-12 mx-auto text-navy/20 mb-3" aria-hidden="true" />
            <p className="text-navy/50">Loading notes...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="mt-8 text-center animate-fade-in">
            <NotebookPen className="w-12 h-12 mx-auto text-navy/20 mb-3" aria-hidden="true" />
            <p className="text-navy/50">No notes yet. Add your first one above.</p>
          </div>
        ) : (
          <ul className="mt-8 space-y-4 animate-fade-in" role="list">
            {notes.map((note) => (
              <NoteItem key={note.id} note={note} />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}