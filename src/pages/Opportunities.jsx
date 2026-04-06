import { useState } from "react";
import { opportunities } from "../data/mockData";

function Opportunities({ isAlumni = false }) {
  const [form, setForm] = useState({ role: "", company: "", type: "Internship", domain: "", deadline: "" });
  const [posted, setPosted] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const allOpps = [...opportunities, ...posted];

  const handlePost = () => {
    if (!form.role || !form.company) return;
    setPosted([...posted, { ...form, id: Date.now(), postedBy: "Priya Sharma", date: new Date().toISOString().slice(0, 10) }]);
    setForm({ role: "", company: "", type: "Internship", domain: "", deadline: "" });
    setShowForm(false);
  };

  return (
    <div>
      <div className="page-header">
        <div><h2>Opportunities</h2><p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>Internships and job postings from alumni</p></div>
        {isAlumni && <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>+ Post Opportunity</button>}
      </div>
      {isAlumni && showForm && (
        <div className="card" style={{ padding: 24, marginBottom: 24 }}>
          <div className="section-title">Post New Opportunity</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="form-group"><label className="form-label">Role Title</label><input className="form-input" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="e.g. SWE Intern" /></div>
            <div className="form-group"><label className="form-label">Company</label><input className="form-input" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Company name" /></div>
            <div className="form-group"><label className="form-label">Type</label><select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Internship</option><option>Full-time</option></select></div>
            <div className="form-group"><label className="form-label">Deadline</label><input className="form-input" type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })} /></div>
          </div>
          <button className="btn btn-green" onClick={handlePost}>Post Opportunity</button>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
        {allOpps.map(o => (
          <div key={o.id} className="card" style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span className={`badge ${o.type === "Internship" ? "badge-blue" : "badge-purple"}`}>{o.type}</span>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>Due: {o.deadline}</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{o.role}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14 }}>{o.company} · Posted by {o.postedBy}</div>
            {!isAlumni && <button className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>Apply Now</button>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Opportunities;