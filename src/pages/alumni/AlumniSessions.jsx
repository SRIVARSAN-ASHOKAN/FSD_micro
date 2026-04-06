import { useState } from "react";

const initialSessions = [
  { id: 1, student: "Aditya Kumar", topic: "Resume Review", date: "2024-01-20", time: "3:00 PM", status: "upcoming" },
  { id: 2, student: "Meera Iyer", topic: "Mock Interview", date: "2024-01-15", time: "5:00 PM", status: "completed" },
];

function AlumniSessions() {
  const [sessions, setSessions] = useState(initialSessions);
  const [form, setForm] = useState({ student: "", topic: "", date: "", time: "" });
  const [showForm, setShowForm] = useState(false);

  const schedule = () => {
    if (!form.student || !form.topic || !form.date) return;
    setSessions([...sessions, { ...form, id: Date.now(), status: "upcoming" }]);
    setForm({ student: "", topic: "", date: "", time: "" });
    setShowForm(false);
  };

  return (
    <div>
      <div className="page-header">
        <div><h2>Sessions</h2><p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>Scheduled mentorship sessions</p></div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>+ Schedule Session</button>
      </div>

      {showForm && (
        <div className="card" style={{ padding: 24, marginBottom: 24 }}>
          <div className="section-title">New Session</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="form-group"><label className="form-label">Student Name</label><input className="form-input" value={form.student} onChange={e => setForm({ ...form, student: e.target.value })} placeholder="Student name" /></div>
            <div className="form-group"><label className="form-label">Topic</label><input className="form-input" value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })} placeholder="e.g. Resume Review" /></div>
            <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Time</label><input className="form-input" type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} /></div>
          </div>
          <button className="btn btn-green" onClick={schedule}>Schedule</button>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {sessions.map(s => (
          <div key={s.id} className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <div style={{ background: s.status === "upcoming" ? "var(--blue-light)" : "var(--green-light)", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: s.status === "upcoming" ? "var(--blue)" : "var(--green)" }}>{s.date.split("-")[2]}</div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>Jan</div>
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{s.topic}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>with {s.student} · {s.time}</div>
              </div>
            </div>
            <span className={`badge badge-${s.status === "upcoming" ? "blue" : "green"}`}>{s.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AlumniSessions;
