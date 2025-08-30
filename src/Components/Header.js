import React from "react";
import { FaBell, FaSignOutAlt } from "react-icons/fa";

const Header = ({ username = "Admin", onLogout, notifications = [] }) => {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h1>Admin Dashboard</h1>
      </div>
      <div className="header-right">
        <div className="notifications">
          <FaBell />
          {notifications.length > 0 && (
            <span className="badge">{notifications.length}</span>
          )}
        </div>
        <div className="user-info">
          <span>{username}</span>
          <button className="btn logout" onClick={onLogout}>
            <FaSignOutAlt />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
