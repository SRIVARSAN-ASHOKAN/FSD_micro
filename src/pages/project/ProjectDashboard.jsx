import { useNavigate } from "react-router-dom";
import { projects } from "../../data/mockData";

const statusColor = { "on-track": "green", "at-risk": "amber", "ahead": "blue", "delayed": "red" };

function ProjectDashboard() {
  const navigate = useNavigate();
  const avg = Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length);

  return (
    <div>
      <div className="page-header">
        <div><h2>Project Monitor 📊</h2><p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>Real-time project progress overview</p></div>
        <button className="btn btn-primary" onClick={() => navigate("/project/projects")}>View All Projects</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--blue-light)" }}>📁</div><div><div className="stat-num">{projects.length}</div><div className="stat-label">Total Projects</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--green-light)" }}>✅</div><div><div className="stat-num">{projects.filter(p=>p.status==="on-track"||p.status==="ahead").length}</div><div className="stat-label">On Track / Ahead</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--red-light)" }}>⚠️</div><div><div className="stat-num">{projects.filter(p=>p.status==="delayed"||p.status==="at-risk").length}</div><div className="stat-label">Delayed / At Risk</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--amber-light)" }}>📈</div><div><div className="stat-num">{avg}%</div><div className="stat-label">Avg Progress</div></div></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {projects.map(p => (
          <div key={p.id} className="card" style={{ padding: 20, cursor: "pointer" }} onClick={() => navigate("/project/projects")}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</div>
              <span className={`badge badge-${statusColor[p.status]}`}>{p.status.replace("-", " ")}</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14 }}>
              👥 {p.team.slice(0, 2).join(", ")}{p.team.length > 2 ? ` +${p.team.length - 2}` : ""} · 🧑‍🏫 {p.mentor}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>Progress</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{p.progress}%</span>
            </div>
            <div className="progress-bar">
              <div className={`progress-fill ${statusColor[p.status] === "red" ? "red" : statusColor[p.status] === "amber" ? "amber" : "green"}`} style={{ width: `${p.progress}%` }} />
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 10 }}>Last updated: {p.lastUpdate}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectDashboard;