import React, { useEffect, useState } from "react";
import API from "../api/axiosInstance";

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, presentToday: 0 });
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    async function load() {
      try {
        // simple stats endpoints (backend should provide summary; fallback to fetching)
        const res = await API.get("/manager/summary").catch(() => ({ data: [] }));
        const all = res.data || [];
        const today = new Date().toISOString().split("T")[0];
        const total = all.length ? new Set(all.map(a => a.userId)).size : 0;
        const presentToday = all.filter(a => a.date === today).length;
        setStats({ total, presentToday });
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div className="card">
      <h2>Welcome {user?.name || "User"}</h2>
      <div className="grid">
        <div className="stat">
          <h3>Total Records</h3>
          <p>{stats.total}</p>
        </div>
        <div className="stat">
          <h3>Present Today</h3>
          <p>{stats.presentToday}</p>
        </div>
      </div>

      <section>
        <h3>Quick Actions</h3>
        <div className="actions">
          <a className="btn" href="/mark">Mark Attendance</a>
          <a className="btn" href="/history">View History</a>
        </div>
      </section>
    </div>
  );
}
