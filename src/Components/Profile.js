import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import io from "socket.io-client";

// Connect to backend Socket.IO
const socket = io("http://localhost:5000"); // Replace with your backend URL

const ManageUsers = () => {
  const [tab, setTab] = useState("all"); // "all" or "admin"
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    type: "user",
    image: "",
  });
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [search, setSearch] = useState("");

  // Fetch users on tab change or search
  useEffect(() => {
    fetchUsers();
  }, [tab]);

  // Listen for real-time notifications
  useEffect(() => {
    socket.on("newUser", (data) => {
      toast.info(`New user joined: ${data.name} (${data.email})`);
      fetchUsers(); // Optional: auto-refresh the table
    });

    return () => {
      socket.off("newUser");
    };
  }, []);

  const fetchUsers = async () => {
    try {
      const url =
        tab === "admin"
          ? "http://localhost:5000/api/admin/admin-added-users"
          : `http://localhost:5000/api/admin/users?search=${search}`;
      const res = await axios.get(url);
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  // Search handlers
  const handleSearchChange = (e) => setSearch(e.target.value);
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  // Add new user handlers
  const handleChange = (e) => setNewUser({ ...newUser, [e.target.name]: e.target.value });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => setNewUser({ ...newUser, image: reader.result });
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/admin/users", {
        ...newUser,
        addedByAdmin: true,
      });
      setUsers([...users, res.data.user]);
      setShowModal(false);
      setNewUser({ name: "", email: "", password: "", type: "user", image: "" });
      toast.success(`User ${res.data.user.name} added successfully!`);
    } catch (err) {
      console.error(err);
      toast.error("Error adding user");
    }
  };

  // Edit user handlers
  const handleEdit = (user) => {
    setEditingUser(user._id);
    setFormData({ name: user.name, city: user.city, image: user.image || "" });
  };

  const handleSave = async () => {
    if (!formData.name || !formData.city) {
      toast.warning("Name and City cannot be empty!");
      return;
    }
    await axios.put(`http://localhost:5000/api/admin/users/${editingUser}`, formData);
    setEditingUser(null);
    fetchUsers();
    toast.success("User updated successfully!");
  };

  const handleEditImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setFormData({ ...formData, image: reader.result });
    reader.readAsDataURL(file);
  };

  // Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${id}`);
      setUsers(users.filter((u) => u._id !== id));
      toast.info("User deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Error deleting user");
    }
  };

  return (
    <div className="dashboard-container">
      <h1>Manage Users</h1>

      <div className="tabs">
        <button className={tab === "all" ? "active" : ""} onClick={() => setTab("all")}>
          All Users
        </button>
        <button className={tab === "admin" ? "active" : ""} onClick={() => setTab("admin")}>
          Admin Added Users
        </button>
      </div>

      {tab === "all" && (
        <form onSubmit={handleSearchSubmit} style={{ marginBottom: "20px", textAlign: "center" }}>
          <input
            type="text"
            placeholder="Search by name, email, or city..."
            value={search}
            onChange={handleSearchChange}
            className="edit-input"
            style={{ width: "300px" }}
          />
          <button className="btn edit" type="submit" style={{ marginLeft: "10px" }}>
            Search
          </button>
        </form>
      )}

      {tab === "admin" && (
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add User
        </button>
      )}

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Image</th>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u, i) => (
              <tr key={u._id}>
                <td>{i + 1}</td>
                <td>
                  {editingUser === u._id ? (
                    <input type="file" onChange={handleEditImage} />
                  ) : u.image ? (
                    <img
                      src={u.image}
                      alt={u.name}
                      style={{ width: "60px", height: "60px", borderRadius: "50%", objectFit: "cover" }}
                    />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>
                  {editingUser === u._id ? (
                    <input
                      className="edit-input"
                      value={formData.name || ""}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  ) : (
                    u.name
                  )}
                </td>
                <td>{u.email}</td>
                <td>
                  {editingUser === u._id ? (
                    <input
                      className="edit-input"
                      value={formData.city || ""}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  ) : (
                    u.city
                  )}
                </td>
                <td>{u.type}</td>
                <td>
                  {editingUser === u._id ? (
                    <>
                      <button className="btn save" onClick={handleSave}>Save</button>
                      <button className="btn cancel" onClick={() => setEditingUser(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button className="btn edit" onClick={() => handleEdit(u)}>Edit</button>
                      <button className="btn delete" onClick={() => handleDelete(u._id)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>No users found</td>
            </tr>
          )}
        </tbody>
      </table>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Add New User</h3>
            <form onSubmit={handleAddUser}>
              <input type="text" name="name" placeholder="Name" value={newUser.name} onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email" value={newUser.email} onChange={handleChange} required />
              <input type="password" name="password" placeholder="Password" value={newUser.password} onChange={handleChange} required />
              <select name="type" value={newUser.type} onChange={handleChange}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              <input type="file" accept="image/*" onChange={handleImageUpload} />
              {newUser.image && <img src={newUser.image} alt="preview" width="60" />}
              <div className="modal-actions">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast container for notifications */}
      <ToastContainer position="top-right" autoClose={5000} />
    </div>
  );
};

export default ManageUsers;
