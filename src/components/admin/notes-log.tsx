"use client";

import { useState } from "react";
import { addBookingNote } from "@/app/admin/(authenticated)/bookings/actions";

interface Note {
  id: string;
  user_name: string;
  created_at: string;
  note: string;
}

export function NotesLog({ bookingId, notes }: { bookingId: string; notes: Note[] }) {
  const [text, setText] = useState("");
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium">Internal notes</h3>
      {notes.length === 0 && <p className="text-sm text-gray-500">No notes yet.</p>}
      <ul className="space-y-2">
        {notes.map((n) => (
          <li key={n.id} className="border rounded p-2 text-sm">
            <div className="text-xs text-gray-500">{n.user_name} -- {new Date(n.created_at).toLocaleString()}</div>
            <div className="whitespace-pre-wrap">{n.note}</div>
          </li>
        ))}
      </ul>
      <form action={addBookingNote} className="space-y-2">
        <input type="hidden" name="id" value={bookingId} />
        <textarea
          name="note"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className="w-full border rounded p-2 text-sm"
          required
        />
        <button type="submit" className="px-3 py-1 bg-gray-900 text-white rounded text-sm">Add note</button>
      </form>
    </div>
  );
}
