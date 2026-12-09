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
      <li className="rounded border p-3">
        <input
          className="w-full rounded border p-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="mt-2 w-full rounded border p-2"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          className="mt-2 mr-3 text-sm text-green-700"
          onClick={handleSave}
        >
          Save
        </button>
        <button className="mt-2 text-sm text-gray-600" onClick={handleCancel}>
          Cancel
        </button>
      </li>
    );
  }

  return (
    <li className="rounded border p-3">
      <h2 className="font-bold">{note.title}</h2>
      <p className="text-sm">{note.content}</p>
      {note.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={note.imageUrl}
          alt={note.title}
          className="mt-2 max-h-48 rounded"
        />
      )}
      <button
        className="mt-2 mr-3 text-sm text-blue-600"
        onClick={() => setEditing(true)}
      >
        Edit
      </button>
      <button
        className="mt-2 text-sm text-red-600"
        onClick={() => deleteNote(note.id)}
      >
        Delete
      </button>
    </li>
  );
}