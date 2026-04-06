import { useState } from "react";

function AlumniProfile() {
  const [profile, setProfile] = useState({
    name: "Priya Sharma", batch: "2018", company: "Google",
    role: "Senior SDE", domain: "Software Engineering",
    bio: "5 years at Google, passionate about distributed systems.",
    skills: "React, Node.js, System Design",
  });
  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <div>
      <div className="page-header"><h2>My Profile</h2></div>
      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 24 }}>
        <div className="card" style={{ padding: 24, textAlign: "center" }}>
          <div className="avatar avatar-blue" style={{ width: 72, height: 72, fontSize: 26, margin: "0 auto 14px" }}>PS</div>
          <div style={{ fontWeight: 700, fontSize: 17 }}>{profile.name}</div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>{profile.role} @ {profile.company}</div>
          <div style={{ margin: "14px 0" }}><span className="badge badge-green">✓ Verified</span></div>
          <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>{profile.bio}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center", marginTop: 14 }}>
            {profile.skills.split(",").map(s => <span key={s} className="tag">{s.trim()}</span>)}
          </div>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <div className="section-title">Edit Information</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[["name","Full Name"],["batch","Batch Year"],["company","Company"],["role","Current Role"],["domain","Domain"]].map(([k, label]) => (
              <div key={k} className="form-group">
                <label className="form-label">{label}</label>
                <input className="form-input" value={profile[k]} onChange={e => setProfile({ ...profile, [k]: e.target.value })} />
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Skills (comma separated)</label>
              <input className="form-input" value={profile.skills} onChange={e => setProfile({ ...profile, skills: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea className="form-input" rows={3} value={profile.bio} onChange={e => setProfile({ ...profile, bio: e.target.value })} style={{ resize: "vertical" }} />
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
            {saved && <span className="badge badge-green">✓ Saved!</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AlumniProfile;