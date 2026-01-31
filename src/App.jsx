import { useState, useEffect} from "react"
import NotesForm from "./Components/NotesForm";
import NotesList from "./Components/List";
import './App.css'

function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(()=> {
    const savedNotes= JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);

  }, []);

   const saveNotes = (updatedNotes) => {
     setNotes(updatedNotes);
     localStorage.setItem("notes", JSON.stringify(updatedNotes));
   };

   const addNote = () => {
     if (!currentNote.trim()) return;

     const newNote = { id: Date.now(), text: currentNote };
     saveNotes([...notes, newNote]);
     setCurrentNote("");
   };

    const updateNote = () => {
      const updatedNotes = notes.map((note) =>
        note.id === editId ? { ...note, text: currentNote } : note,
      );
      saveNotes(updatedNotes);
      setCurrentNote("");
      setEditId(null);
    };

     const deleteNote = (id) => {
       const updatedNotes = notes.filter((note) => note.id !== id);
       saveNotes(updatedNotes);
     };

     const startEdit = (note) => {
      setEditId(note.id);
      setCurrentNote(note.text);
     }
  

  return (
    <div className="min-h-screen bg-orange-50 flex justify-center items-start p-6">
      <div className="border border-dashed border-oranged-900 rounded-3xl p-6 w-full max-w-4xl">
        <h1 className=" font-[roboto] text-4xl font-bold mb-4 text-red-900 italic">
          Notes CRUD App
        </h1>
        <p className="font-[roboto] ">
          Wireframe-friendly layout to demo CRUD + localStorage.</p>

          <NotesForm 
          currentNote={currentNote}
          setCurrentNote={setCurrentNote}
          addNote={addNote}
          updatedNote={updateNote}
          editId={editId}
          />

          <NotesList
            notes={notes}
            startEdit={startEdit}
            deleteNote={deleteNote}
            />


      </div>
    </div>
  );
}

export default App
