import { useState } from "react";
import { projects, reviews } from "../../data/mockData";

const statusColor = { "on-track": "green", "at-risk": "amber", "ahead": "blue", "delayed": "red" };

export function AllProjects() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? projects : projects.filter(p => p.status === filter);

  return (
    <div>
      <div className="page-header"><h2>All Projects</h2></div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["all", "on-track", "ahead", "at-risk", "delayed"].map(s => (
          <button key={s} className={`btn ${filter === s ? "btn-primary" : "btn-outline"} btn-sm`} onClick={() => setFilter(s)}>
            {s === "all" ? "All" : s.replace("-", " ")}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {filtered.map(p => (
          <div key={p.id} className="card" style={{ padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{p.title}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>Mentor: {p.mentor} &nbsp;·&nbsp; Last update: {p.lastUpdate}</div>
                <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>Team: {p.team.join(", ")}</div>
              </div>
              <span className={`badge badge-${statusColor[p.status]}`} style={{ fontSize: 13, padding: "5px 14px" }}>{p.status.replace("-", " ")}</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>Overall Progress</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{p.progress}%</span>
            </div>
            <div className="progress-bar" style={{ marginBottom: 16 }}>
              <div className={`progress-fill ${statusColor[p.status] === "red" ? "red" : statusColor[p.status] === "amber" ? "amber" : "green"}`} style={{ width: `${p.progress}%` }} />
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {p.milestones.map((m, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, padding: "4px 10px", background: m.done ? "var(--green-light)" : "var(--bg)", border: `1px solid ${m.done ? "var(--green)" : "var(--border)"}`, borderRadius: 6, fontSize: 12, color: m.done ? "var(--green)" : "var(--muted)" }}>
                  {m.done ? "✓" : "○"} {m.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Milestones() {
  return (
    <div>
      <div className="page-header"><h2>Milestones Overview</h2></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {projects.map(p => {
          const done = p.milestones.filter(m => m.done).length;
          return (
            <div key={p.id} className="card" style={{ padding: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</div>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{done}/{p.milestones.length} completed</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
                {p.milestones.map((m, i) => (
                  <div key={i} style={{ padding: 14, background: m.done ? "var(--green-light)" : "var(--bg)", border: `1px solid ${m.done ? "var(--green)" : "var(--border)"}`, borderRadius: 8, textAlign: "center" }}>
                    <div style={{ fontSize: 20, marginBottom: 6 }}>{m.done ? "✅" : "⏳"}</div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: m.done ? "var(--green)" : "var(--muted)" }}>{m.name}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Reviews() {
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(3);
  const [submitted, setSubmitted] = useState([]);

  const submit = (id) => {
    if (!feedback) return;
    setSubmitted([...submitted, id]);
    setFeedback(""); setSelected(null);
  };

  return (
    <div>
      <div className="page-header"><h2>Project Reviews</h2></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {projects.map(p => {
          const review = reviews.find(r => r.projectId === p.id);
          const done = submitted.includes(p.id);
          return (
            <div key={p.id} className="card" style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: selected === p.id ? 16 : 0 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 3 }}>{p.title}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>Mentor: {p.mentor}</div>
                  {review && <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>Last review: {"⭐".repeat(review.rating)} — "{review.feedback.slice(0, 60)}..."</div>}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {done
                    ? <span className="badge badge-green">Review Submitted</span>
                    : <button className="btn btn-primary btn-sm" onClick={() => setSelected(selected === p.id ? null : p.id)}>+ Add Review</button>
                  }
                </div>
              </div>

              {selected === p.id && (
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                  <div style={{ marginBottom: 12 }}>
                    <div className="form-label" style={{ marginBottom: 8 }}>Rating</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      {[1,2,3,4,5].map(n => (
                        <button key={n} style={{ background: n <= rating ? "var(--amber)" : "var(--bg)", border: "1px solid var(--border)", borderRadius: 6, padding: "6px 12px", fontSize: 16, cursor: "pointer" }} onClick={() => setRating(n)}>⭐</button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Feedback</label>
                    <textarea className="form-input" rows={3} value={feedback} onChange={e => setFeedback(e.target.value)} placeholder="Write your review..." style={{ resize: "vertical" }} />
                  </div>
                  <button className="btn btn-green" onClick={() => submit(p.id)}>Submit Review</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Reports() {
  const total = projects.length;
  const avgProgress = Math.round(projects.reduce((s, p) => s + p.progress, 0) / total);

  return (
    <div>
      <div className="page-header">
        <div><h2>Reports & Analytics</h2></div>
        <button className="btn btn-outline">⬇ Export CSV</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Projects", val: total, icon: "📁", color: "blue" },
          { label: "Avg Progress", val: `${avgProgress}%`, icon: "📈", color: "green" },
          { label: "On Track", val: projects.filter(p=>p.status==="on-track"||p.status==="ahead").length, icon: "✅", color: "green" },
          { label: "Needs Attention", val: projects.filter(p=>p.status==="delayed"||p.status==="at-risk").length, icon: "⚠️", color: "amber" },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: `var(--${s.color}-light)` }}>{s.icon}</div>
            <div><div className="stat-num">{s.val}</div><div className="stat-label">{s.label}</div></div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 24 }}>
        <div className="section-title">Project Summary Table</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
              {["Project", "Team Size", "Mentor", "Progress", "Status", "Last Update"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td style={{ padding: "12px 14px", fontWeight: 500, fontSize: 14 }}>{p.title}</td>
                <td style={{ padding: "12px 14px", fontSize: 14 }}>{p.team.length}</td>
                <td style={{ padding: "12px 14px", fontSize: 13, color: "var(--muted)" }}>{p.mentor}</td>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="progress-bar" style={{ width: 80 }}><div className="progress-fill green" style={{ width: `${p.progress}%` }} /></div>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{p.progress}%</span>
                  </div>
                </td>
                <td style={{ padding: "12px 14px" }}><span className={`badge badge-${statusColor[p.status]}`}>{p.status.replace("-", " ")}</span></td>
                <td style={{ padding: "12px 14px", fontSize: 13, color: "var(--muted)" }}>{p.lastUpdate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
