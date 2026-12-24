// The form used for both adding and editing a subject.
import { useState } from "react";

const emptyForm = { name: "", attended: 0, total: 0, minimum: 75 };

export default function SubjectForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(editing || emptyForm);

  // Copies the old form and changes only the field that was typed in.
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    // Input boxes give us text, so convert the numbers.
    const worked = await onSave({
      name: form.name,
      attended: Number(form.attended),
      total: Number(form.total),
      minimum: Number(form.minimum),
    });
    if (worked) setForm(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editing ? "Edit subject" : "Add a subject"}</h2>

      <label>
        Subject name
        <input name="name" value={form.name} onChange={handleChange}
          maxLength="50" required />
      </label>
      <label>
        Classes attended
        <input name="attended" type="number" min="0" value={form.attended}
          onChange={handleChange} required />
      </label>
      <label>
        Total classes
        <input name="total" type="number" min="0" value={form.total}
          onChange={handleChange} required />
      </label>
      <label>
        Minimum %
        <input name="minimum" type="number" min="1" max="99"
          value={form.minimum} onChange={handleChange} required />
      </label>

      <button type="submit">{editing ? "Save changes" : "Add subject"}</button>
      {editing && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
