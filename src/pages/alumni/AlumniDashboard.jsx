import { useNavigate } from "react-router-dom";
import { mentorshipRequests, opportunities } from "../../data/mockData";

function AlumniDashboard() {
  const navigate = useNavigate();
  const myRequests = mentorshipRequests.filter(r => r.alumniId === 1);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Welcome, Priya! 🏆</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>Senior SDE @ Google · Mentoring {myRequests.filter(r=>r.status==="approved").length} students</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/alumni/opportunities")}>+ Post Opportunity</button>
      </div>

      <div className="stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--blue-light)" }}>📨</div><div><div className="stat-num">{myRequests.length}</div><div className="stat-label">Total Requests</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--green-light)" }}>✅</div><div><div className="stat-num">{myRequests.filter(r=>r.status==="approved").length}</div><div className="stat-label">Active Mentees</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--amber-light)" }}>⏳</div><div><div className="stat-num">{myRequests.filter(r=>r.status==="pending").length}</div><div className="stat-label">Pending</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--purple-light)" }}>💼</div><div><div className="stat-num">{opportunities.length}</div><div className="stat-label">Posted Jobs</div></div></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div className="section-title" style={{ marginBottom: 0 }}>Mentorship Requests</div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate("/alumni/requests")}>View All</button>
          </div>
          {myRequests.map(r => (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{r.studentName}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{r.topic}</div>
              </div>
              <span className={`badge badge-${r.status === "approved" ? "green" : "amber"}`}>{r.status}</span>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div className="section-title">Your Profile</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div className="avatar avatar-blue" style={{ width: 56, height: 56, fontSize: 20 }}>PS</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>Priya Sharma</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>Senior SDE @ Google · Batch 2018</div>
              </div>
            </div>
            <div style={{ padding: "12px", background: "var(--bg)", borderRadius: 8 }}>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6 }}>SKILLS</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {["React","Node.js","System Design"].map(s => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>
            <button className="btn btn-outline" style={{ justifyContent: "center" }} onClick={() => navigate("/alumni/profile")}>Edit Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AlumniDashboard;
