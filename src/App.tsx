 import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import DashboardLayout from "./pages/Dashboard";
import MainDashboard from "./pages/MainDashboard";
import Status from "./pages/Status";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import SafetyMonitoring from "./pages/SafetyMonitoring";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Dashboard shell with nested routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="MainDashboard" replace />} />
          <Route path="MainDashboard" element={<MainDashboard />} />
          <Route path="safety-monitoring" element={<SafetyMonitoring />} />
          <Route path="safety" element={<SafetyMonitoring />} />
          <Route path="status" element={<Status />} />
          <Route path="contact" element={<Contact />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}






