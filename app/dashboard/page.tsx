"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Dashboard() {
  const [title, setTitle] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [notes, setNotes] = useState<any[]>([]);

  async function loadNotes() {
    const { data, error } = await supabase
      .from("design_notes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Error loading notes: " + error.message);
      return;
    }

    setNotes(data || []);
  }

  async function saveNote() {
    setMessage("Saving...");

    const { error } = await supabase.from("design_notes").insert({
      title,
      website_url: websiteUrl,
      category,
      description,
      tags: "",
    });

    if (error) {
      setMessage("Error: " + error.message);
      return;
    }

    setTitle("");
    setWebsiteUrl("");
    setCategory("");
    setDescription("");
    setMessage("Note saved successfully.");

    loadNotes();
  }

  async function deleteNote(id: string) {
  setMessage("Deleting...");

  const { error } = await supabase
    .from("design_notes")
    .delete()
    .eq("id", id);

  if (error) {
    setMessage("Error deleting note: " + error.message);
    return;
  }

  setMessage("Note deleted successfully.");
  loadNotes();
}

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

      <p className="mt-2 text-gray-600">
        Save your web design ideas here.
      </p>

      <div className="mt-8 max-w-xl rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900">
          Add a design note
        </h2>

        <div className="mt-4 space-y-4">
          <input
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
            placeholder="Website URL"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
          />

          <input
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <textarea
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={saveNote}
            className="rounded-lg bg-black px-5 py-3 text-white hover:bg-gray-800"
          >
            Save note
          </button>

          {message && <p className="text-sm text-gray-600">{message}</p>}
        </div>
      </div>

      <div className="mt-10 max-w-xl space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Saved notes
        </h2>

        {notes.length === 0 ? (
          <p className="text-gray-600">No notes saved yet.</p>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <h3 className="font-bold text-gray-900">{note.title}</h3>
              <p className="mt-1 text-sm text-gray-500">
                {note.category}
              </p>
              <p className="mt-2 text-sm text-gray-700">
                {note.description}
              </p>
              <p className="mt-2 text-sm text-blue-600">
                {note.website_url}
              </p>
                <button
                onClick={() => deleteNote(note.id)}
                className="mt-4 rounded-lg border border-red-300 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                    Delete
                    </button>

            </div>
          ))
        )}
      </div>
    </main>
  );
}