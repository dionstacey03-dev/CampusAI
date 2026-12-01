import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "campusAI_assignments";

function readAssignments() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readSubjects() {
  try {
    const saved = localStorage.getItem("campusAI_subjects");
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function todayString() {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

const emptyForm = {
  title: "",
  subject: "",
  dueDate: "",
  priority: "Medium",
  notes: "",
};

function Assignments() {
  const [assignments, setAssignments] = useState(readAssignments);
  const [subjects] = useState(readSubjects);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
  }, [assignments]);

  const counts = useMemo(() => ({
    all: assignments.length,
    pending: assignments.filter((item) => !item.completed).length,
    completed: assignments.filter((item) => item.completed).length,
  }), [assignments]);

  const filteredAssignments = useMemo(() => {
    const filtered = assignments.filter((item) => {
      if (filter === "Pending") return !item.completed;
      if (filter === "Completed") return item.completed;
      return true;
    });

    return filtered.sort((a, b) => {
      if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed);
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    });
  }, [assignments, filter]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const title = form.title.trim();
    if (!title) return;

    const assignment = {
      id: editingId ?? Date.now(),
      title,
      subject: form.subject.trim(),
      dueDate: form.dueDate,
      priority: form.priority,
      notes: form.notes.trim(),
      completed: assignments.find((item) => item.id === editingId)?.completed ?? false,
    };

    setAssignments((current) => editingId === null
      ? [...current, assignment]
      : current.map((item) => item.id === editingId ? assignment : item));
    resetForm();
  }

  function startEditing(assignment) {
    setEditingId(assignment.id);
    setForm({
      title: assignment.title,
      subject: assignment.subject ?? "",
      dueDate: assignment.dueDate ?? "",
      priority: assignment.priority ?? "Medium",
      notes: assignment.notes ?? "",
    });
    document.querySelector(".assignment-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toggleCompleted(id) {
    setAssignments((current) => current.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item));
  }

  function deleteAssignment(assignment) {
    if (!window.confirm(`Delete “${assignment.title}”?`)) return;
    setAssignments((current) => current.filter((item) => item.id !== assignment.id));
    if (editingId === assignment.id) resetForm();
  }

  function formatDueDate(date) {
    if (!date) return "No due date";
    const due = new Date(`${date}T00:00:00`);
    return due.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }

  function dueLabel(assignment) {
    if (!assignment.dueDate) return "No due date";
    if (assignment.completed) return "Completed";
    const days = Math.ceil((new Date(`${assignment.dueDate}T00:00:00`) - new Date(`${todayString()}T00:00:00`)) / 86400000);
    if (days < 0) return `${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"} overdue`;
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";
    return `Due in ${days} days`;
  }

  return (
    <div className="assignments-page">
      <div className="subjects-header">
        <div>
          <p className="welcome">STAY ON TRACK</p>
          <h1 className="page-title">📝 Assignments</h1>
          <p className="page-description">Keep coursework organized and make every deadline manageable.</p>
        </div>
      </div>

      <section className="subjects-summary assignment-summary" aria-label="Assignment summary">
        <div><span>Total</span><strong>{counts.all}</strong></div>
        <div><span>Pending</span><strong>{counts.pending}</strong></div>
        <div><span>Completed</span><strong>{counts.completed}</strong></div>
      </section>

      <section className="panel assignment-form">
        <div className="panel-heading">
          <h2>{editingId === null ? "Add an assignment" : "Edit assignment"}</h2>
          {editingId !== null && <button type="button" onClick={resetForm}>Cancel edit</button>}
        </div>
        <form onSubmit={handleSubmit}>
          <label>
            Assignment title *
            <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Database design report" required maxLength={120} />
          </label>
          <div className="assignment-form-row">
            <label>
              Subject
              <select name="subject" value={form.subject} onChange={handleChange}>
                <option value="">Choose a subject</option>
                {subjects.map((subject) => <option key={subject.id} value={subject.name}>{subject.name}</option>)}
              </select>
            </label>
            <label>
              Due date
              <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} min={editingId === null ? todayString() : undefined} />
            </label>
          </div>
          <div className="assignment-form-row">
            <label>
              Priority
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option>Low</option><option>Medium</option><option>High</option>
              </select>
            </label>
            <label>
              Notes
              <input name="notes" value={form.notes} onChange={handleChange} placeholder="Optional details" maxLength={300} />
            </label>
          </div>
          <button className="primary-button" type="submit">{editingId === null ? "Add assignment" : "Save changes"}</button>
        </form>
      </section>

      <section className="assignment-list-section">
        <div className="panel-heading assignment-list-heading">
          <h2>Your coursework</h2>
          <div className="assignment-filters" role="group" aria-label="Filter assignments">
            {["All", "Pending", "Completed"].map((option) => (
              <button key={option} type="button" className={filter === option ? "selected" : ""} aria-pressed={filter === option} onClick={() => setFilter(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>

        {filteredAssignments.length === 0 ? (
          <div className="panel assignment-empty">
            <span>📋</span>
            <h3>{filter === "All" ? "No assignments yet" : `No ${filter.toLowerCase()} assignments`}</h3>
            <p>Add your coursework above to keep track of due dates and priorities.</p>
          </div>
        ) : (
          <div className="assignment-list">
            {filteredAssignments.map((assignment) => (
              <article className={`assignment-card ${assignment.completed ? "is-completed" : ""}`} key={assignment.id}>
                <button className="assignment-check" type="button" aria-label={assignment.completed ? "Mark as pending" : "Mark as completed"} aria-pressed={assignment.completed} onClick={() => toggleCompleted(assignment.id)}>
                  {assignment.completed ? "✓" : ""}
                </button>
                <div className="assignment-card-content">
                  <div className="assignment-title-row">
                    <h3>{assignment.title}</h3>
                    <span className={`priority priority-${assignment.priority.toLowerCase()}`}>{assignment.priority}</span>
                  </div>
                  <p className="assignment-meta">{assignment.subject || "No subject"} · {formatDueDate(assignment.dueDate)}</p>
                  {assignment.notes && <p className="assignment-notes">{assignment.notes}</p>}
                  <span className={`assignment-due ${!assignment.completed && assignment.dueDate && assignment.dueDate < todayString() ? "overdue" : ""}`}>{dueLabel(assignment)}</span>
                </div>
                <div className="assignment-actions">
                  <button type="button" onClick={() => startEditing(assignment)}>Edit</button>
                  <button type="button" onClick={() => deleteAssignment(assignment)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Assignments;
