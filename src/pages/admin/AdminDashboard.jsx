import { useNavigate } from "react-router-dom";
import { alumni, students, mentorshipRequests } from "../../data/mockData";

function AdminDashboard() {
  const navigate = useNavigate();
  const unverified = alumni.filter(a => !a.verified);

  return (
    <div>
      <div className="page-header">
        <div><h2>Admin Dashboard 🛡️</h2><p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>Platform overview and management</p></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--blue-light)" }}>👥</div><div><div className="stat-num">{alumni.length}</div><div className="stat-label">Total Alumni</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--green-light)" }}>🎓</div><div><div className="stat-num">{students.length}</div><div className="stat-label">Students</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--amber-light)" }}>⏳</div><div><div className="stat-num">{unverified.length}</div><div className="stat-label">Pending Verification</div></div></div>
        <div className="stat-card"><div className="stat-icon" style={{ background: "var(--purple-light)" }}>🤝</div><div><div className="stat-num">{mentorshipRequests.length}</div><div className="stat-label">Total Connections</div></div></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div className="section-title" style={{ marginBottom: 0 }}>Pending Verifications</div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate("/admin/verify")}>View All</button>
          </div>
          {unverified.length === 0
            ? <p style={{ color: "var(--muted)", fontSize: 14 }}>All alumni verified ✓</p>
            : unverified.map(a => (
              <div key={a.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div className={`avatar avatar-${a.color}`}>{a.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{a.name}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>{a.role} @ {a.company}</div>
                  </div>
                </div>
                <span className="badge badge-amber">Pending</span>
              </div>
            ))
          }
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div className="section-title">Recent Connections</div>
          {mentorshipRequests.map(r => (
            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{r.studentName} → {r.alumniName}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{r.topic}</div>
              </div>
              <span className={`badge badge-${r.status === "approved" ? "green" : "amber"}`}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;