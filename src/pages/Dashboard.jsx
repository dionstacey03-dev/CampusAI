import { useMemo } from "react";
import { Link } from "react-router-dom";

function readArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function Dashboard() {
  const subjects = useMemo(() => readArray("campusAI_subjects"), []);
  const assignments = useMemo(() => readArray("campusAI_assignments"), []);
  const pendingAssignments = assignments.filter((item) => !item.completed);
  const completedAssignments = assignments.filter((item) => item.completed);
  const upcomingAssignments = pendingAssignments
    .filter((item) => item.dueDate)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3);

  const today = new Date();
  const dateLabel = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(today);

  function dueLabel(date) {
    const due = new Date(`${date}T00:00:00`);
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const days = Math.round((due - start) / 86400000);
    if (days < 0) return `${Math.abs(days)} day${days === -1 ? "" : "s"} overdue`;
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";
    return `Due in ${days} days`;
  }

  return (
    <>
      <header>
        <div>
          <p className="welcome">YOUR CAMPUS WORKSPACE</p>
          <h1>Welcome back, Dion 👋</h1>
          <p className="subtitle">{dateLabel} · Make today count.</p>
        </div>
        <div className="profile">
          <div className="avatar">DS</div>
          <div>
            <strong>Dion Stacey</strong>
            <p>Software Engineering</p>
          </div>
        </div>
      </header>

      <section className="stats" aria-label="Study overview">
        <div className="stat-card"><span aria-hidden="true">📚</span><div><p>Subjects</p><h2>{subjects.length}</h2></div></div>
        <div className="stat-card"><span aria-hidden="true">📝</span><div><p>Total assignments</p><h2>{assignments.length}</h2></div></div>
        <div className="stat-card"><span aria-hidden="true">⏳</span><div><p>Pending</p><h2>{pendingAssignments.length}</h2></div></div>
        <div className="stat-card"><span aria-hidden="true">✓</span><div><p>Completed</p><h2>{completedAssignments.length}</h2></div></div>
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <h2>Upcoming deadlines</h2>
            <Link className="panel-link" to="/assignments">View assignments →</Link>
          </div>
          {upcomingAssignments.length ? upcomingAssignments.map((item) => (
            <article className="deadline" key={item.id}>
              <div><strong>{item.title}</strong><p>{item.subject || "No subject"} · {new Date(`${item.dueDate}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</p></div>
              <span>{dueLabel(item.dueDate)}</span>
            </article>
          )) : (
            <div className="dashboard-empty">
              <span aria-hidden="true">✨</span>
              <strong>No upcoming deadlines</strong>
              <p>Add an assignment with a due date and it will appear here.</p>
              <Link className="text-action" to="/assignments">Add an assignment →</Link>
            </div>
          )}
        </div>

        <div className="panel ai-panel">
          <div className="ai-icon" aria-hidden="true">✦</div>
          <p className="ai-label">CAMPUS AI · IN DEVELOPMENT</p>
          <h2>Your study companion</h2>
          <p>The AI assistant is being prepared. For now, organize your subjects and coursework in one focused workspace.</p>
          <Link className="ai-button" to="/ai-assistant">Explore CampusAI →</Link>
        </div>

        <div className="panel">
          <div className="panel-heading"><h2>Your subjects</h2><Link className="panel-link" to="/subjects">Manage subjects →</Link></div>
          {subjects.length ? (
            <div className="dashboard-subjects">
              {subjects.slice(0, 4).map((subject) => (
                <div className="dashboard-subject" key={subject.id}>
                  <span className="subject-mini-icon">{subject.icon || "📚"}</span>
                  <div><strong>{subject.name}</strong><p>{subject.code}</p></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="dashboard-empty"><strong>Your subject list is empty</strong><p>Add your current university subjects to get started.</p><Link className="text-action" to="/subjects">Add your first subject →</Link></div>
          )}
        </div>

        <div className="panel">
          <h2>Keep your momentum</h2>
          <p className="panel-copy">A little progress every day adds up. Start by recording the work you need to complete.</p>
          <div className="quick-actions" aria-label="Quick actions">
            <Link to="/assignments">
              <span className="quick-action-icon" aria-hidden="true">＋</span>
              <span className="quick-action-copy"><strong>Add assignment</strong><small>Track your coursework</small></span>
              <span className="quick-action-arrow" aria-hidden="true">↗</span>
            </Link>
            <Link to="/subjects">
              <span className="quick-action-icon" aria-hidden="true">▦</span>
              <span className="quick-action-copy"><strong>Add subject</strong><small>Organize your modules</small></span>
              <span className="quick-action-arrow" aria-hidden="true">↗</span>
            </Link>
            <Link to="/study-planner">
              <span className="quick-action-icon" aria-hidden="true">◷</span>
              <span className="quick-action-copy"><strong>Study planner</strong><small>Plan your next session</small></span>
              <span className="quick-action-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
          <p className="data-note">Your information is stored in this browser on this device. Cloud sync is not available yet.</p>
        </div>
      </section>
    </>
  );
}

export default Dashboard;