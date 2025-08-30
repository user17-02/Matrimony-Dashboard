import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaUser, FaCog, FaSignOutAlt, FaClipboardList } from "react-icons/fa";

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Admin Dashboard</h2>
      <nav>
        {/* Overview */}
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          <FaHome /> Overview
        </Link>

        {/* Manage Users */}
        <Link to="/profile" className={location.pathname === "/profile" ? "active" : ""}>
          <FaUser /> Manage Users
        </Link>

        {/* Manage Interests */}
        <Link to="/settings" className={location.pathname === "/settings" ? "active" : ""}>
          <FaCog /> Manage Interests
        </Link>

        {/* Logout */}
        <Link to="/logout" className={location.pathname === "/logout" ? "active" : ""}>
          <FaSignOutAlt /> Logout
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;
