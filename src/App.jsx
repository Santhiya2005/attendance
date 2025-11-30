import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MarkAttendance from "./pages/MarkAttendance";
import AttendanceHistory from "./pages/AttendanceHistory";
import ManagerDashboard from "./pages/ManagerDashboard";
import AllEmployees from "./pages/AllEmployees";
import Reports from "./pages/Reports";

export default function App() {
  const token = localStorage.getItem("token");
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/" />} />
          <Route path="/mark" element={token ? <MarkAttendance /> : <Navigate to="/" />} />
          <Route path="/history" element={token ? <AttendanceHistory /> : <Navigate to="/" />} />
          <Route path="/manager" element={token ? <ManagerDashboard /> : <Navigate to="/" />} />
          <Route path="/employees" element={token ? <AllEmployees /> : <Navigate to="/" />} />
          <Route path="/reports" element={token ? <Reports /> : <Navigate to="/" />} />
          <Route path="*" element={<h2>404 — Not Found</h2>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
