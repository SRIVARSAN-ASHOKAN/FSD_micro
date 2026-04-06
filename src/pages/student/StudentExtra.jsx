import { mentorshipRequests } from "../../data/mockData";

export function StudentRequests() {
  return (
    <div>
      <div className="page-header"><h2>My Mentorship Requests</h2></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {mentorshipRequests.map(r => (
          <div key={r.id} className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{r.topic}</div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>To: <strong>{r.alumniName}</strong> · {r.date}</div>
            </div>
            <span className={`badge badge-${r.status === "approved" ? "green" : r.status === "rejected" ? "red" : "amber"}`} style={{ fontSize: 13, padding: "6px 14px" }}>
              {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudentConnections() {
  const approved = mentorshipRequests.filter(r => r.status === "approved");
  return (
    <div>
      <div className="page-header"><h2>Active Connections</h2></div>
      {approved.length === 0
        ? <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>No active connections yet.</div>
        : approved.map(r => (
          <div key={r.id} className="card" style={{ padding: 20, marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Connected with {r.alumniName}</div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>Topic: {r.topic}</div>
            </div>
            <button className="btn btn-primary btn-sm">💬 Message</button>
          </div>
        ))
      }
    </div>
  );
}