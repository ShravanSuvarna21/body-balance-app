// src/components/admin/EditProfile.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateUserProfile } from "../../slices/UserSlice"; // adjust path

// import { updateProfile } from "your-actions"; // Replace with your backend action

export default function EditProfile() {
  const { account } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: account?.name || "",
    email: account?.email || "",
    contact: account?.contact || "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUserProfile(form)); // Enable when backend is connected
    console.log("Updated profile:", form);
    navigate("/adminDashboard/my-profile");
  };

  return (
    <div className="container mt-4 d-flex justify-content-center align-items-center fade-in">
      <div
        className="card p-4 shadow-lg"
        style={{
          maxWidth: "500px",
          width: "100%",
          backgroundColor: "#161b22",
          color: "#fff",
          border: "1px solid #30363d",
          borderRadius: "12px",
        }}
      >
        <h4 className="text-center mb-4 text-info">
          <i className="bi bi-pencil-fill me-2"></i>Edit Profile
        </h4>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-light">Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="form-control bg-dark text-white border-secondary"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-light">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="form-control bg-dark text-white border-secondary"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-light">Contact</label>
            <input
              type="text"
              name="contact"
              value={form.contact}
              onChange={handleChange}
              className="form-control bg-dark text-white border-secondary"
              placeholder="Enter your contact number"
            />
          </div>

          <div className="d-flex justify-content-between mt-4">
            <button type="submit" className="btn btn-success btn-sm">
              <i className="bi bi-check-circle-fill me-1"></i>Save Changes
            </button>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={() => navigate("/adminDashboard/my-profile")}
            >
              <i className="bi bi-x-circle me-1"></i>Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
