import React, { useState } from "react";
import API from "../api/axiosInstance";

export default function MarkAttendance() {
  const [msg, setMsg] = useState("");

  const checkIn = async () => {
    try {
      const res = await API.post("/attendance/checkin");
      setMsg(res.data.message || "Checked in");
    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  const checkOut = async () => {
    try {
      const res = await API.post("/attendance/checkout");
      setMsg(res.data.message || "Checked out");
    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="card">
      <h2>Mark Attendance</h2>
      <div className="mark-buttons">
        <button className="btn" onClick={checkIn}>Check In</button>
        <button className="btn" onClick={checkOut}>Check Out</button>
      </div>
      {msg && <p className="info">{msg}</p>}
    </div>
  );
}
