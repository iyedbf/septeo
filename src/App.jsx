import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardLayout from "./components/DashboardLayout";
import DashboardHomePage from "./pages/DashboardHomePage";
import StatisticsPage from "./pages/StatisticsPage";
import BuPage from "./pages/BuPage";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";
import ProfilePage from "./pages/ProfilePage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import PodiumPage from "./pages/PodiumPage";
import TrainingPage from "./pages/TrainingPage";
import PermissionsPage from "./pages/PermissionsPage";
import AttendancePage from "./pages/AttendancePage";
import AuditPage from "./pages/AuditPage";

function App() {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  return (
    <Routes>
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />}
      />

      <Route
        path="/dashboard"
        element={isAuthenticated ? <DashboardLayout /> : <Navigate to="/" />}
      >
        <Route index element={<DashboardHomePage />} />
        <Route path="statistics" element={<StatisticsPage />} />
        <Route path="bu" element={<BuPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:id" element={<ServiceDetailPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="podium" element={<PodiumPage />} />
        <Route path="training" element={<TrainingPage />} />
        <Route path="permissions" element={<PermissionsPage />} />
        <Route path="attendance" element={<AttendancePage />} />
                <Route path="audit" element={<AuditPage />} />

      </Route>
    </Routes>
  );
}

export default App;