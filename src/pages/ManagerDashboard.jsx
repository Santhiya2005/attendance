import React, { useEffect, useState } from "react";
import API from "../api/axiosInstance";

export default function ManagerDashboard() {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await API.get("/manager/summary");
        setAttendance(res.data || []);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div className="card">
      <h2>Manager Dashboard</h2>
      <p>Total attendance records: {attendance.length}</p>
      <table className="table">
        <thead>
          <tr><th>Date</th><th>UserId</th><th>CheckIn</th><th>CheckOut</th></tr>
        </thead>
        <tbody>
          {attendance.map((r) => (
            <tr key={r._id}>
              <td>{r.date}</td>
              <td>{r.userId}</td>
              <td>{r.checkIn || "-"}</td>
              <td>{r.checkOut || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
