import { useNavigate } from "react-router-dom";
import { alumni, mentorshipRequests, opportunities } from "../../data/mockData";

function StudentDashboard() {
  const navigate = useNavigate();
  const approved = mentorshipRequests.filter(r => r.status === "approved");
  const pending = mentorshipRequests.filter(r => r.status === "pending");

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Welcome back, Aditya! 👋</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>3rd Year · CSE · Your mentorship journey starts here</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/student/browse")}>Browse Alumni</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--blue-light)" }}>🤝</div><div><div className="stat-num">{approved.length}</div><div className="stat-label">Active Connections</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--amber-light)" }}>⏳</div><div><div className="stat-num">{pending.length}</div><div className="stat-label">Pending Requests</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--green-light)" }}>💼</div><div><div className="stat-num">{opportunities.length}</div><div className="stat-label">New Opportunities</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--purple-light)" }}>👨‍🏫</div><div><div className="stat-num">{alumni.filter(a=>a.verified).length}</div><div className="stat-label">Verified Alumni</div></div></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div className="section-title" style={{ marginBottom: 0 }}>Featured Alumni</div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate("/student/browse")}>View All</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {alumni.filter(a => a.verified).slice(0, 3).map(a => (
              <div key={a.id} style={{ display: "flex", alignItems: "flex-start", gap: 12, paddingBottom: 14, borderBottom: "1px solid var(--border)" }}>
                <div className={`avatar avatar-${a.color}`}>{a.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{a.name} <span className="badge badge-green" style={{ fontSize: 10 }}>✓</span></div>
                  <div style={{ fontSize: 12, color: "var(--muted)", margin: "3px 0" }}>{a.role} @ {a.company}</div>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 5 }}>
                    {a.skills.slice(0, 2).map(s => <span key={s} className="tag">{s}</span>)}
                  </div>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => navigate("/student/browse")}>Connect</button>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div className="section-title" style={{ marginBottom: 0 }}>My Requests</div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate("/student/requests")}>View All</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {mentorshipRequests.map(r => (
              <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: 12, background: "var(--bg)", borderRadius: 8 }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 500 }}>{r.topic}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>To: {r.alumniName} · {r.date}</div>
                </div>
                <span className={`badge badge-${r.status === "approved" ? "green" : r.status === "rejected" ? "red" : "amber"}`}>{r.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 20, gridColumn: "1 / -1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div className="section-title" style={{ marginBottom: 0 }}>Latest Opportunities</div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate("/student/opportunities")}>View All</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {opportunities.map(o => (
              <div key={o.id} style={{ border: "1px solid var(--border)", borderRadius: 10, padding: 16, background: "var(--light)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span className={`badge ${o.type === "Internship" ? "badge-blue" : "badge-purple"}`}>{o.type}</span>
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>Due: {o.deadline}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{o.role}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14 }}>{o.company} · {o.postedBy}</div>
                <button className="btn btn-outline btn-sm" style={{ width: "100%", justifyContent: "center" }}>Apply Now</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;