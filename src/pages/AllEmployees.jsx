import React, { useEffect, useState } from "react";
import API from "../api/axiosInstance";

export default function AllEmployees() {
  const [emps, setEmps] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await API.get("/manager/employees");
        setEmps(res.data || []);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div className="card">
      <h2>All Employees</h2>
      <table className="table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>
          {emps.map(e => (
            <tr key={e._id}>
              <td>{e.name}</td>
              <td>{e.email}</td>
              <td>{e.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
