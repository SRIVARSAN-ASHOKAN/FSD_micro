import { useNavigate } from "react-router-dom";
import "./Landing.css";

const portals = [
  { role: "student", path: "/student", icon: "🎓", title: "Student Portal", desc: "Browse alumni, request mentorship, find opportunities", color: "blue" },
  { role: "alumni", path: "/alumni", icon: "🏆", title: "Alumni Portal", desc: "Share expertise, mentor students, post opportunities", color: "green" },
  { role: "admin", path: "/admin", icon: "🛡️", title: "Admin Panel", desc: "Verify profiles, manage users, monitor interactions", color: "purple" },
  { role: "project", path: "/project", icon: "📊", title: "Project Monitor", desc: "Track projects, review milestones, generate reports", color: "amber" },
];

function Landing() {
  const navigate = useNavigate();
  return (
    <div className="landing">
      <div className="landing-hero">
        <div className="landing-badge">🎓 Campus Connect Platform</div>
        <h1 className="landing-title">Alumni Networking &<br /><span>Project Monitoring</span> Portal</h1>
        <p className="landing-sub">A unified platform connecting students, alumni, mentors, and coordinators for better outcomes.</p>
      </div>

      <div className="portal-grid">
        {portals.map((p) => (
          <div key={p.role} className={`portal-card portal-card--${p.color}`} onClick={() => navigate(p.path)}>
            <div className="portal-card-icon">{p.icon}</div>
            <div className="portal-card-title">{p.title}</div>
            <div className="portal-card-desc">{p.desc}</div>
            <div className="portal-card-cta">Enter Portal →</div>
          </div>
        ))}
      </div>

      <div className="landing-stats">
        <div className="ls-item"><div className="ls-num">1,200+</div><div className="ls-label">Alumni Registered</div></div>
        <div className="ls-item"><div className="ls-num">340+</div><div className="ls-label">Active Mentorships</div></div>
        <div className="ls-item"><div className="ls-num">86</div><div className="ls-label">Projects Tracked</div></div>
        <div className="ls-item"><div className="ls-num">92%</div><div className="ls-label">Placement Rate</div></div>
      </div>
    </div>
  );
}

export default Landing;