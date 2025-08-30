import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaUsers, FaHeart, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Home = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admin/stats")
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!stats) return <h2 className="loading">Loading...</h2>;

  const data = [
    { name: "Users", value: stats.totalUsers },
    { name: "Interests", value: stats.totalInterests },
    { name: "Accepted", value: stats.acceptedRequests },
    { name: "Denied", value: stats.deniedRequests },
  ];

  return (
    <div className="overview-container">
      <h1 className="overview-title">Dashboard Overview</h1>

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="card">
          <FaUsers className="card-icon users" />
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="card">
          <FaHeart className="card-icon interests" />
          <h3>Total Interests</h3>
          <p>{stats.totalInterests}</p>
        </div>
        <div className="card accepted">
          <FaCheckCircle className="card-icon accepted" />
          <h3>Accepted Requests</h3>
          <p>{stats.acceptedRequests}</p>
        </div>
        <div className="card denied">
          <FaTimesCircle className="card-icon denied" />
          <h3>Denied Requests</h3>
          <p>{stats.deniedRequests}</p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="chart-container">
        <h2 className="chart-title">Requests Overview</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
           <Bar dataKey="value" fill="#2563eb" radius={[10, 10, 0, 0]} maxBarSize={50} />

          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Home;
