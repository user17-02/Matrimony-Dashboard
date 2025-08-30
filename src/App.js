import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import io from "socket.io-client";
import Sidebar from "./Components/Sidebar";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Profile from "./Components/Profile";
import Interests from "./Components/Interests";
import Settings from "./Components/Settings";
import "./App.css";

const socket = io("http://localhost:5000"); // backend socket

function App() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    socket.on("newNotification", (notif) => {
      setNotifications((prev) => [...prev, notif]);
    });

    return () => {
      socket.off("newNotification");
    };
  }, []);

  const handleLogout = () => {
    // clear session / redirect to login
    console.log("Logout clicked");
  };

  return (
    <Router>
      <div className="app">
        <Sidebar />
        <Header
          username="Admin"
          onLogout={handleLogout}
          notifications={notifications}
        />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile socket={socket} />} />
            <Route path="/interests" element={<Interests socket={socket} />} />
            <Route path="/settings" element={<Settings />} />
             
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
