import React, { useEffect, useState } from "react";
import API from "../api/axiosInstance";

export default function AttendanceHistory() {
  const [list, setList] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await API.get("/attendance/history");
        setList(res.data || []);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div className="card">
      <h2>Attendance History</h2>
      {list.length === 0 ? (
        <p>No records found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr><th>Date</th><th>Check In</th><th>Check Out</th><th>Status</th></tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r._id}>
                <td>{r.date}</td>
                <td>{r.checkIn || "-"}</td>
                <td>{r.checkOut || "-"}</td>
                <td>{r.status || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
