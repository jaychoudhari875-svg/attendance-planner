// Shows one subject with its result, buttons and history.

function getMessage({ status, canMiss, mustAttend }) {
  if (status === "no classes") return "No classes recorded yet.";
  if (status === "danger") return `Attend the next ${mustAttend} class(es) to recover.`;
  if (status === "warning") return "You cannot miss the next class.";
  return `You can miss ${canMiss} class(es).`;
}

export default function SubjectCard({ subject, onMark, onEdit, onDelete }) {
  const { name, attended, total, minimum, history, result } = subject;

  return (
    <section className={`card ${result.status}`}>
      <h2>{name} <span className="label">{result.status}</span></h2>
      <p>
        <strong>{result.percentage}%</strong> ({attended} of {total} classes,
        minimum {minimum}%)
      </p>
      <p>{getMessage(result)}</p>

      <button onClick={() => onMark(true)}>Present</button>
      <button onClick={() => onMark(false)}>Absent</button>
      <button onClick={onEdit}>Edit</button>
      <button onClick={onDelete}>Delete</button>

      {history.length > 0 && (
        <details>
          <summary>History ({history.length})</summary>
          <ul>
            {history.map((entry) => (
              <li key={entry._id}>
                {new Date(entry.date).toLocaleDateString()}:{" "}
                {entry.present ? "Present" : "Absent"}
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
