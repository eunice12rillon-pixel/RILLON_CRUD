import React from "react";

function NoteList({ notes, startEdit, deleteNote }) {
  return (
    <div className="border border-orange-900 rounded-2xl bg-orange-100 p-4">
      <h2 className="font-[roboto] text-xl text-orange-900 mb-4 italic">
        Notes
      </h2>
      <ul className="space-y-4">
        {notes.length === 0 ? (
          <li className="font-[roboto] p-3 bg-orange-50 rounded border border-orange-700 text-orange-700 italic">
            Add Something :D
          </li>
        ) : (
          notes.map((note) => (
            <li
              key={note.id}
              className="flex justify-between items-center p-3 border-2 border-dotted border-amber-900 bg-white rounded"
            >
              <span className="flex-1 font-[roboto] text-black">
                {note.text}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(note)}
                  className="border border-black px-3 py-1 rounded-2xl bg-amber-50 font-[roboto] text-orange-900"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="border border-black px-3 py-1 rounded-2xl bg-amber-50 font-[roboto] text-orange-900"
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default List;
