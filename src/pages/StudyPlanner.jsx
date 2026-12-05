import { useEffect, useMemo, useState } from "react";
import { readStoredArray, writeStoredArray, getLocalDateString } from "../utils/campusStorage";

const KEY = "campusAI_studySessions";
const blank = { title: "", subject: "", date: getLocalDateString(), start: "16:00", duration: "60", notes: "" };

function StudyPlanner() {
  const [sessions, setSessions] = useState(() => readStoredArray(localStorage, KEY));
  const [subjects] = useState(() => readStoredArray(localStorage, "campusAI_subjects"));
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("Upcoming");

  useEffect(() => writeStoredArray(localStorage, KEY, sessions), [sessions]);
  const visible = useMemo(() => sessions.filter((s) => filter === "All" || (filter === "Upcoming" ? s.date >= getLocalDateString() : s.date < getLocalDateString())).sort((a,b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start)), [sessions, filter]);
  const totalMinutes = visible.reduce((sum, s) => sum + Number(s.duration || 0), 0);

  function submit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.date) return;
    const item = { ...form, id: editing ?? Date.now(), title: form.title.trim(), duration: Math.max(5, Math.min(720, Number(form.duration) || 60)) };
    setSessions((current) => editing === null ? [...current, item] : current.map((s) => s.id === editing ? item : s));
    setForm(blank); setEditing(null);
  }
  function edit(item) { setEditing(item.id); setForm({ title:item.title, subject:item.subject || "", date:item.date, start:item.start || "16:00", duration:String(item.duration || 60), notes:item.notes || "" }); }
  function remove(id) { if (window.confirm("Delete this study session?")) setSessions((current) => current.filter((s) => s.id !== id)); }

  return <div className="feature-page">
    <div className="subjects-header"><div><p className="welcome">PLAN WITH PURPOSE</p><h1 className="page-title">📅 Study Planner</h1><p className="page-description">Build a realistic study routine and keep every session in one place.</p></div></div>
    <div className="feature-stats"><div><span>Sessions shown</span><strong>{visible.length}</strong></div><div><span>Planned study time</span><strong>{Math.floor(totalMinutes/60)}h {totalMinutes%60}m</strong></div><div><span>All sessions</span><strong>{sessions.length}</strong></div></div>
    <section className="panel feature-form"><h2>{editing === null ? "Add a study session" : "Edit study session"}</h2><form onSubmit={submit}>
      <label>What will you study?<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Revise database normalization" required maxLength={120}/></label>
      <div className="feature-form-grid"><label>Subject<select value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}><option value="">General study</option>{subjects.map(s=><option key={s.id} value={s.name}>{s.name}</option>)}</select></label><label>Date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required/></label><label>Start time<input type="time" value={form.start} onChange={e=>setForm({...form,start:e.target.value})}/></label><label>Duration (minutes)<input type="number" min="5" max="720" step="5" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})}/></label></div>
      <label>Notes<input value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Optional goals or resources" maxLength={250}/></label>
      <div className="feature-actions"><button className="primary-button" type="submit">{editing === null ? "Add session" : "Save session"}</button>{editing !== null && <button className="secondary-button" type="button" onClick={()=>{setEditing(null);setForm(blank)}}>Cancel</button>}</div>
    </form></section>
    <div className="feature-list-heading"><h2>Your study schedule</h2><div className="assignment-filters">{["Upcoming","Past","All"].map(f=><button key={f} className={filter===f?"selected":""} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
    {visible.length ? <div className="feature-list">{visible.map(s=><article className="panel feature-row" key={s.id}><div className="feature-date"><strong>{new Date(s.date+"T00:00:00").toLocaleDateString(undefined,{day:"2-digit"})}</strong><span>{new Date(s.date+"T00:00:00").toLocaleDateString(undefined,{month:"short"})}</span></div><div className="feature-row-main"><h3>{s.title}</h3><p>{s.subject || "General study"} · {s.start || "Time not set"} · {s.duration} min</p>{s.notes && <small>{s.notes}</small>}</div><div className="feature-row-actions"><button onClick={()=>edit(s)}>Edit</button><button onClick={()=>remove(s.id)}>Delete</button></div></article>)}</div> : <div className="panel assignment-empty"><span>🗓️</span><h3>No {filter.toLowerCase()} sessions</h3><p>Add a session above to start planning your study time.</p></div>}
  </div>;
}
export default StudyPlanner;