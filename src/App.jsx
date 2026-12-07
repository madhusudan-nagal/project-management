import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./Pages/LoginPage";
import MainLayout from "./layouts/mainLayout";
import DashboardPage from "./Pages/DashboardPage";
import ProjectPage from "./Pages/ProjectPage";
import ProjectDetailsPage from "./Pages/ProjectDetailsPage";
import TasksPage from "./Pages/TasksPage";
import TeamPage from "./Pages/TeamPage";
import MemberDetailsPage from "./Pages/MemberDetailsPage";
import SettingsPage from "./Pages/SettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* public */}
        <Route path="/login" element={<LoginPage />} />

        {/* protected: everything inside needs a login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="projects" element={<ProjectPage />} />
            <Route path="projects/:id" element={<ProjectDetailsPage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="team" element={<TeamPage />} />
            <Route path="team/:id" element={<MemberDetailsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
