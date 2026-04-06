import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import "./Layout.css";

function Layout({ role }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar role={role} />
      <main style={{ flex: 1, padding: "28px 32px", overflowY: "auto" }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;