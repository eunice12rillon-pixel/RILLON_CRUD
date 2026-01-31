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
    <div className="mb-7">
      <h2 className="text-xs font-[roboto] font-semibold text-orange-500 uppercase tracking-wider mb-3">
        CREATE A NOTE
      </h2>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          placeholder="Enter a note"
          className="flex-1 border border-orange-700 rounded-lg px-3 py-2.5 text-sm text-orange-700 placeholder-orange-700 focus:outline-none focus:ring-orange-700 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
        >
          {editId ? "Update" : "Add Note"}
        </button>
      </form>
    </div>
  );
}

export default NotesForm;
