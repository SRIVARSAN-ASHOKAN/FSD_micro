import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const menus = {
  student: [
    { path: "/student", label: "Dashboard", icon: "🏠" },
    { path: "/student/browse", label: "Browse Alumni", icon: "🔍" },
    { path: "/student/requests", label: "My Requests", icon: "📨" },
    { path: "/student/connections", label: "Connections", icon: "🤝" },
    { path: "/student/opportunities", label: "Opportunities", icon: "💼" },
  ],
  alumni: [
    { path: "/alumni", label: "Dashboard", icon: "🏠" },
    { path: "/alumni/profile", label: "My Profile", icon: "👤" },
    { path: "/alumni/requests", label: "Mentorship Requests", icon: "📨" },
    { path: "/alumni/sessions", label: "Sessions", icon: "📅" },
    { path: "/alumni/opportunities", label: "Post Opportunity", icon: "💼" },
  ],
  admin: [
    { path: "/admin", label: "Dashboard", icon: "🏠" },
    { path: "/admin/verify", label: "Verify Alumni", icon: "✅" },
    { path: "/admin/users", label: "Manage Users", icon: "👥" },
    { path: "/admin/interactions", label: "Interactions", icon: "💬" },
    { path: "/admin/stories", label: "Success Stories", icon: "🌟" },
  ],
  project: [
    { path: "/project", label: "Dashboard", icon: "🏠" },
    { path: "/project/projects", label: "All Projects", icon: "📁" },
    { path: "/project/milestones", label: "Milestones", icon: "🎯" },
    { path: "/project/reviews", label: "Reviews", icon: "📝" },
    { path: "/project/reports", label: "Reports", icon: "📊" },
  ],
};

const roleLabels = {
  student: { title: "Student Portal", sub: "Aditya Kumar" },
  alumni: { title: "Alumni Portal", sub: "Priya Sharma" },
  admin: { title: "Admin Panel", sub: "Administrator" },
  project: { title: "Project Monitor", sub: "Dr. Ramesh Kumar" },
};

function Sidebar({ role }) {
  const navigate = useNavigate();
  const items = menus[role] || [];
  const info = roleLabels[role] || {};

  return (
    <aside style={{ width: 240, minHeight: "100vh", background: "#0f172a", display: "flex", flexDirection: "column", flexShrink: 0, position: "sticky", top: 0, height: "100vh" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "20px 20px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ fontSize: 26 }}>🎓</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9" }}>{info.title}</div>
          <div style={{ fontSize: 11, color: "#64748b", marginTop: 1 }}>{info.sub}</div>
        </div>
      </div>

      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2, padding: "16px 10px" }}>
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === `/${role}` || item.path === "/project"}
            className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}
          >
            <span style={{ fontSize: 16, width: 20, textAlign: "center" }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: 16, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <button
          onClick={() => navigate("/")}
          style={{ width: "100%", padding: "8px", background: "transparent", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, color: "#94a3b8", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}
        >
          ← Switch Portal
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;