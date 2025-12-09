"use client";

import { useState, useEffect } from "react";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/api/notes");

      if (!response.ok) {
        throw new Error("Failed to fetch notes");
      }

      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching notes:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <p className="text-gray-500">Loading notes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center p-8">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="flex justify-center items-center p-8">
        <p className="text-gray-500">No notes found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-2xl font-bold mb-4">Notes</h2>
      {notes.map((note) => (
        <div
          key={note.note_id}
          className="bg-white shadow rounded-lg p-6 border border-gray-200"
        >
          <div className="mb-2">
            <p className="text-sm text-gray-500">
              {new Date(note.created_at).toLocaleDateString()} at{" "}
              {new Date(note.created_at).toLocaleTimeString()}
            </p>
          </div>
          <div className="prose max-w-none">
            <p className="text-gray-800">{note.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
