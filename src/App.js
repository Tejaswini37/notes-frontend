import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const API = process.env.REACT_APP_API_URL;
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState({ title: "", description: "" });

  // Load notes
  useEffect(() => {
    axios.get(`${API}/notes`).then((res) => setNotes(res.data));
  }, []);

  const addNote = async () => {
    await axios.post(`${API}/notes`, input);
    setNotes([...notes, input]);
    setInput({ title: "", description: "" });
  };

  return (
    <div style={{ margin: "40px" }}>
      <h1>Notes App</h1>

      <input
        placeholder="Title"
        value={input.title}
        onChange={(e) => setInput({ ...input, title: e.target.value })}
      />
      <br /><br />

      <textarea
        placeholder="Description"
        value={input.description}
        onChange={(e) => setInput({ ...input, description: e.target.value })}
      ></textarea>
      <br /><br />

      <button onClick={addNote}>Add Note</button>

      <h2>All Notes</h2>
      {notes.map((note, i) => (
        <div key={i} style={{ border: "1px solid gray", padding: "10px", margin: "10px 0" }}>
          <h3>{note.title}</h3>
          <p>{note.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
