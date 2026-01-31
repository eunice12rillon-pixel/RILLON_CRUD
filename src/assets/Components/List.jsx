import React from "react";

function NotesList({ notes, startEdit, deleteNote }) {
  return (
    <div className=" border-orange-900 rounded-2xl p-4 bg-orange-100">
      <h2 className="font-[roboto] text-sm text-orange-900">N O T E S</h2>
      <ul className="space-y-5">
        {notes.length === 0 ? (
          <li className=" rounded-2xl font-[roboto] p-3 bg-orange-50 rounded border border-dashed border-orange-700 text-amber-400 italic">
            Add Something! :D
          </li>
        ) : (
          notes.map((note) => (
            <li
              key={note.id}
              className="flex justify-between items-center p-3 border-2 border-dotted border-orange-700 bg-orange-50 rounded-2xl"
            >
              <span className="flex-1 font-[roboto] text-amber-900 ">
                {note.text}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(note)}
                  className="border border-orange-900 px-3 py-1 rounded-2xl bg-amber-50 font-[roboto] text-orange-900"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="border border-orange-900 px-3 py-1 rounded-2xl bg-red-100 font-[roboto] text-orange-900"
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

export default NotesList;
