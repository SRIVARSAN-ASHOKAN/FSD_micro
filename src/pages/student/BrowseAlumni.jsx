import { useState } from "react";
import { alumni } from "../../data/mockData";

const domains = ["All", "Software Engineering", "Product Management", "Data Science", "Design"];

function BrowseAlumni() {
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("All");
  const [requested, setRequested] = useState([]);

  const filtered = alumni.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.company.toLowerCase().includes(search.toLowerCase()) ||
      a.skills.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchDomain = domain === "All" || a.domain === domain;
    return matchSearch && matchDomain;
  });

  return (
    <div>
      <div className="page-header">
        <div><h2>Browse Alumni</h2><p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>Find your perfect mentor</p></div>
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 24, background: "white", padding: 16, borderRadius: 10, border: "1px solid var(--border)" }}>
        <input className="form-input" style={{ flex: 1 }} placeholder="🔍  Search by name, company, or skill..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="form-select" value={domain} onChange={e => setDomain(e.target.value)}>
          {domains.map(d => <option key={d}>{d}</option>)}
        </select>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
        {filtered.map(a => (
          <div key={a.id} className="card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div className={`avatar avatar-${a.color}`} style={{ width: 52, height: 52, fontSize: 18 }}>{a.avatar}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15, display: "flex", alignItems: "center", gap: 6 }}>
                  {a.name} {a.verified && <span className="badge badge-green" style={{ fontSize: 10 }}>✓</span>}
                </div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{a.role}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>@ {a.company} · Batch {a.batch}</div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>{a.bio}</p>
            <div><span className="badge badge-blue">{a.domain}</span></div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {a.skills.map(s => <span key={s} className="tag">{s}</span>)}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>👥 {a.mentees} mentees</span>
              {requested.includes(a.id)
                ? <span className="badge badge-amber">Request Sent</span>
                : <button className="btn btn-primary btn-sm" onClick={() => setRequested([...requested, a.id])}>Request Mentorship</button>
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowseAlumni;