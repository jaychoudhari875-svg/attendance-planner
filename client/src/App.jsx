// The main component. It stores the data and passes it to the others.
import { useEffect, useState } from "react";
import * as api from "./api.js";
import SubjectForm from "./SubjectForm.jsx";
import SubjectCard from "./SubjectCard.jsx";

export default function App() {
  const [subjects, setSubjects] = useState([]);
  const [editing, setEditing] = useState(null); // the subject being edited
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Runs one action, then reloads the list. Returns true if it worked.
  async function run(action) {
    try {
      await action();
      setSubjects(await api.getSubjects());
      setError("");
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // The empty [] means: do this once, when the page opens.
  useEffect(() => {
    run(() => {}).then(() => setLoading(false));
  }, []);

  async function handleSave(subject) {
    const worked = await run(() =>
      editing
        ? api.editSubject(editing._id, subject)
        : api.addSubject(subject)
    );
    if (worked) setEditing(null);
    return worked;
  }

  function handleMark(subject, present) {
    setEditing(null); // close the edit form, its numbers would be out of date
    run(() => api.markAttendance(subject._id, present));
  }

  function handleDelete(subject) {
    if (!window.confirm(`Delete ${subject.name}?`)) return;
    if (editing?._id === subject._id) setEditing(null);
    run(() => api.deleteSubject(subject._id));
  }

  return (
    <main>
      <h1>Attendance Planner</h1>
      <p>See how many classes you can safely miss.</p>

      {/* A new key makes React create a fresh form with the right values */}
      <SubjectForm
        key={editing ? editing._id : "new"}
        editing={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      {error && <p className="error" role="alert">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && !error && subjects.length === 0 && (
        <p>No subjects yet. Add your first one above.</p>
      )}

      {subjects.map((subject) => (
        <SubjectCard
          key={subject._id}
          subject={subject}
          onMark={(present) => handleMark(subject, present)}
          onEdit={() => setEditing(subject)}
          onDelete={() => handleDelete(subject)}
        />
      ))}
    </main>
  );
}
