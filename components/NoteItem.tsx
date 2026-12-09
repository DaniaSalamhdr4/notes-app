"use client";

import { useState } from "react";
import { deleteNote, updateNote, type Note } from "@/lib/notes";
import { Pencil, Trash2, Check, X } from "lucide-react";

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
      <li className="glass rounded-2xl p-5 animate-scale-in">
        <input
          className="w-full rounded-xl bg-white/70 border border-white/80 px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="mt-2 w-full rounded-xl bg-white/70 border border-white/80 px-4 py-3 text-base placeholder:text-navy/40 focus:border-sky focus-ring transition-colors duration-200"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="mt-4 flex gap-2">
          <button
            className="flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-white font-medium text-sm hover:bg-sky active:bg-navy/90 focus-ring transition-colors duration-200"
            onClick={handleSave}
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            Save
          </button>
          <button
            className="flex items-center gap-1.5 rounded-full bg-white/50 px-4 py-2 text-navy font-medium text-sm hover:bg-sky/10 hover:text-sky focus-ring transition-colors duration-200"
            onClick={handleCancel}
          >
            <X className="w-4 h-4" aria-hidden="true" />
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className="glass glass-hover rounded-2xl p-5">
      <h2 className="font-semibold text-navy text-base">{note.title}</h2>
      <p className="mt-1 text-sm text-navy/70 leading-relaxed">{note.content}</p>
      {note.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={note.imageUrl}
          alt={note.title}
          className="mt-3 max-h-52 rounded-xl border border-white/30"
        />
      )}
      <div className="mt-4 flex gap-2">
        <button
          className="flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1.5 text-navy text-sm hover:bg-sky/10 hover:text-sky focus-ring transition-colors duration-200"
          onClick={() => setEditing(true)}
        >
          <Pencil className="w-4 h-4" aria-hidden="true" />
          Edit
        </button>
        <button
          className="flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1.5 text-red-700 text-sm hover:bg-red-50 focus-ring transition-colors duration-200"
          onClick={() => deleteNote(note.id)}
        >
          <Trash2 className="w-4 h-4" aria-hidden="true" />
          Delete
        </button>
      </div>
    </li>
  );
}