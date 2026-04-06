import { useState } from "react";
import { alumni, students, mentorshipRequests } from "../../data/mockData";

export function AdminVerify() {
  const [list, setList] = useState(alumni);
  const toggle = (id) => setList(list.map(a => a.id === id ? { ...a, verified: !a.verified } : a));
  return (
    <div>
      <div className="page-header"><h2>Verify Alumni Profiles</h2></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {list.map(a => (
          <div key={a.id} className="card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div className={`avatar avatar-${a.color}`}>{a.avatar}</div>
              <div>
                <div style={{ fontWeight: 600 }}>{a.name}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{a.role} @ {a.company}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span className={`badge badge-${a.verified ? "green" : "amber"}`}>{a.verified ? "✓ Verified" : "Pending"}</span>
              <button className={`btn btn-sm ${a.verified ? "btn-red" : "btn-green"}`} onClick={() => toggle(a.id)}>{a.verified ? "Revoke" : "Verify"}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminUsers() {
  const allUsers = [
    ...alumni.map(a => ({ ...a, type: "Alumni" })),
    ...students.map(s => ({ ...s, type: "Student" })),
  ];
  return (
    <div>
      <div className="page-header"><h2>Manage Users</h2></div>
      <div className="card" style={{ overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
              {["Name","Type","Details","Status","Actions"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allUsers.map((u, i) => (
              <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div className={`avatar avatar-${u.color}`} style={{ width: 34, height: 34, fontSize: 13 }}>{u.avatar}</div>
                    <span style={{ fontWeight: 500 }}>{u.name}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 16px" }}><span className={`badge ${u.type === "Alumni" ? "badge-blue" : "badge-teal"}`}>{u.type}</span></td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--muted)" }}>{u.type === "Alumni" ? `${u.company} · Batch ${u.batch}` : `${u.year} · ${u.branch}`}</td>
                <td style={{ padding: "12px 16px" }}><span className={`badge ${u.verified !== false ? "badge-green" : "badge-amber"}`}>{u.verified !== false ? "Active" : "Pending"}</span></td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn btn-outline btn-sm">View</button>
                    <button className="btn btn-red btn-sm">Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminInteractions() {
  return (
    <div>
      <div className="page-header"><h2>Monitor Interactions</h2></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {mentorshipRequests.map(r => (
          <div key={r.id} className="card" style={{ padding: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{r.studentName} ↔ {r.alumniName}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 3 }}>{r.topic} · {r.date}</div>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <span className={`badge badge-${r.status === "approved" ? "green" : "amber"}`}>{r.status}</span>
              <button className="btn btn-outline btn-sm">View</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminStories() {
  const stories = [
    { name: "Rahul Verma (Batch 2016)", headline: "From campus to Amazon SDE-III", desc: "Mentored by Prof. Das, secured role through alumni referral." },
    { name: "Sneha Pillai (Batch 2020)", headline: "Landed UX role at Zomato", desc: "Connected with senior alumni who guided portfolio building." },
  ];
  return (
    <div>
      <div className="page-header">
        <div><h2>Success Stories</h2></div>
        <button className="btn btn-primary">+ Add Story</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {stories.map((s, i) => (
          <div key={i} className="card" style={{ padding: 24 }}>
            <div style={{ fontSize: 22, marginBottom: 12 }}>🌟</div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{s.headline}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10, lineHeight: 1.6 }}>{s.desc}</div>
            <div style={{ fontSize: 12, color: "var(--blue)", fontWeight: 600 }}>{s.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}