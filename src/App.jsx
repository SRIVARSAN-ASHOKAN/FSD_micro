import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import Landing from "./pages/Landing.jsx";

import StudentDashboard from "./pages/student/StudentDashboard.jsx";
import BrowseAlumni from "./pages/student/BrowseAlumni.jsx";
import { StudentRequests, StudentConnections } from "./pages/student/StudentExtra.jsx";
import Opportunities from "./pages/Opportunities.jsx";

import AlumniDashboard from "./pages/alumni/AlumniDashboard.jsx";
import AlumniProfile from "./pages/alumni/AlumniProfile.jsx";
import AlumniRequests from "./pages/alumni/AlumniRequests.jsx";
import AlumniSessions from "./pages/alumni/AlumniSessions.jsx";

import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import { AdminVerify, AdminUsers, AdminInteractions, AdminStories } from "./pages/admin/AdminPages.jsx";

import ProjectDashboard from "./pages/project/ProjectDashboard.jsx";
import { AllProjects, Milestones, Reviews, Reports } from "./pages/project/ProjectPages.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/student" element={<Layout role="student" />}>
          <Route index element={<StudentDashboard />} />
          <Route path="browse" element={<BrowseAlumni />} />
          <Route path="requests" element={<StudentRequests />} />
          <Route path="connections" element={<StudentConnections />} />
          <Route path="opportunities" element={<Opportunities isAlumni={false} />} />
        </Route>

        <Route path="/alumni" element={<Layout role="alumni" />}>
          <Route index element={<AlumniDashboard />} />
          <Route path="profile" element={<AlumniProfile />} />
          <Route path="requests" element={<AlumniRequests />} />
          <Route path="sessions" element={<AlumniSessions />} />
          <Route path="opportunities" element={<Opportunities isAlumni={true} />} />
        </Route>

        <Route path="/admin" element={<Layout role="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="verify" element={<AdminVerify />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="interactions" element={<AdminInteractions />} />
          <Route path="stories" element={<AdminStories />} />
        </Route>

        <Route path="/project" element={<Layout role="project" />}>
          <Route index element={<ProjectDashboard />} />
          <Route path="projects" element={<AllProjects />} />
          <Route path="milestones" element={<Milestones />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;