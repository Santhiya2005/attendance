import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const userRaw = localStorage.getItem("user");
  const user = userRaw ? JSON.parse(userRaw) : null;

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/dashboard" className="brand">Attendance</Link>
      </div>
      <div className="nav-right">
        {token ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/mark">Mark</Link>
            <Link to="/history">History</Link>
            {user?.role === "manager" && <Link to="/manager">Manager</Link>}
            <Link to="/reports">Reports</Link>
            <button className="btn-ghost" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
