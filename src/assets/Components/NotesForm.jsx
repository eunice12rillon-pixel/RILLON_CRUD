import React from "react";

function NotesForm({
  currentNote,
  setCurrentNote,
  addNote,
  updateNote,
  editId,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      updateNote();
    } else {
      addNote();
    }
  };

  return (
    <div className="mb-5 border-dashed border-amber-600  border px-4 py-4 rounded-2xl ">
      <h2 className="text-xs font-[roboto] font-semibold text-orange-700 uppercase tracking-wider mb-1">
        CREATE A NOTE
      </h2>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          placeholder="Enter a note"
          className="flex-1 border border-orange-700 rounded-lg px-3 py-2.5 text-sm text-orange-900 placeholder-amber-400 focus:outline-none focus:ring-1 focus:ring-orange-700 focus:border-transparent"
        />

        <button
          type="submit"
          className="px-9 py-2.5 bg-orange-800 text-white text-sm font-medium rounded-lg hover:bg-orange-800 "
        >
          {editId ? "Update" : "Add Note"}
        </button>
      </form>
    </div>
  );
}

export default NotesForm;
