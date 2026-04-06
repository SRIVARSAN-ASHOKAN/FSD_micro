import { useState } from "react";
import { mentorshipRequests as initial } from "../../data/mockData";

function AlumniRequests() {
  const [requests, setRequests] = useState(initial.filter(r => r.alumniId === 1));
  const update = (id, status) =>
    setRequests(requests.map(r => r.id === id ? { ...r, status } : r));

  return (
    <div>
      <div className="page-header"><h2>Mentorship Requests</h2></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {requests.map(r => (
          <div key={r.id} className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{r.studentName}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 6 }}>{r.topic}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>Requested on: {r.date}</div>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              {r.status === "pending" ? (
                <>
                  <button className="btn btn-green btn-sm" onClick={() => update(r.id, "approved")}>✓ Accept</button>
                  <button className="btn btn-red btn-sm" onClick={() => update(r.id, "rejected")}>✗ Reject</button>
                </>
              ) : (
                <span className={`badge badge-${r.status === "approved" ? "green" : "red"}`} style={{ fontSize: 13, padding: "6px 14px" }}>
                  {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AlumniRequests;