import React, { useEffect, useState } from "react";
import axios from "axios";


const Settings = () => {
  const [interests, setInterests] = useState([]);

  useEffect(() => {
    fetchInterests();
  }, []);

  const fetchInterests = () => {
    axios.get("http://localhost:5000/api/admin/interests")
      .then(res => setInterests(res.data))
      .catch(err => console.error(err));
  };

  const handleStatusChange = async (id, status) => {
    await axios.put(`http://localhost:5000/api/admin/interests/${id}`, { status });
    fetchInterests();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/interests/${id}`);
    fetchInterests();
  };

  return (
    <div className="dashboard-container">
      <h1>Manage Interests</h1>
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>From</th><th>To</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {interests.length > 0 ? (
            interests.map(i => (
              <tr key={i._id}>
                <td>{i.interestFrom?.name || "N/A"}</td>
                <td>{i.interestTo?.name || "N/A"}</td>
                <td className={`status ${i.status}`}>{i.status}</td>
                <td>
                  {i.status !== "accepted" && (
                    <button className="btn accept" onClick={() => handleStatusChange(i._id, "accepted")}>Accept</button>
                  )}
                  {i.status !== "denied" && (
                    <button className="btn deny" onClick={() => handleStatusChange(i._id, "denied")}>Deny</button>
                  )}
                  <button className="btn delete" onClick={() => handleDelete(i._id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No interests found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Settings;
