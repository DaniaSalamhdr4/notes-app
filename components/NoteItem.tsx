"use client";

import { useState } from "react";
import { deleteNote, updateNote, type Note } from "@/lib/notes";

export default function NoteItem({ note }: { note: Note }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  async function handleSave() {
    if (!title.trim()) return;
    await updateNote(note.id, title, content);
    setEditing(false);
  }

  function handleCancel() {
    setTitle(note.title);
    setContent(note.content);
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="bg-white border border-sky/30 rounded-lg p-4 animate-scale-in">
        <input
          className="w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="mt-2 w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="mt-3 flex gap-3">
          <button
            className="rounded-lg bg-navy px-4 py-2 text-white font-medium text-sm hover:bg-sky active:bg-navy/90 hover-lift focus-ring transition-colors duration-200"
            onClick={handleSave}
          >
            Save
          </button>
          <button
            className="rounded-lg bg-white border border-sky px-4 py-2 text-navy font-medium text-sm hover:bg-cream active:bg-cream/80 hover-lift focus-ring transition-colors duration-200"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className="bg-white border border-sky/30 rounded-lg p-4 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:border-sky/50 hover:-translate-y-0.5 transition-all duration-300">
      <h2 className="font-bold text-navy">{note.title}</h2>
      <p className="mt-1 text-sm text-navy/70">{note.content}</p>
      {note.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={note.imageUrl}
          alt={note.title}
          className="mt-2 max-h-48 rounded border border-sky/20 transition-transform duration-500 hover:scale-[1.01]"
        />
      )}
      <div className="mt-3 flex gap-3">
        <button
          className="text-sm text-navy hover:text-sky transition-colors duration-200"
          onClick={() => setEditing(true)}
        >
          Edit
        </button>
        <button
          className="text-sm text-red-700 hover:text-red-900 transition-colors duration-200"
          onClick={() => deleteNote(note.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}