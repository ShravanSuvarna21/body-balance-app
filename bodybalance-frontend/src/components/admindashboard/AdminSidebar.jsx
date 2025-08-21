import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminDashboard.css";

export default function AdminSidebar() {
  const [open, setOpen] = useState(true);
  const location = useLocation();
  const currentPath = location.pathname;
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, logout!",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        window.location.href = "/";
      }
    });
  };

  const isActive = (path) => currentPath === path;

  return (
    <div className="fixed-sidebar text-white p-3" style={{ width: open ? "250px" : "70px" }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        {open && (
          <h5 className="sidebar-brand mb-0">
            🏋️ <span className="text-gradient">BodyBalance</span>
          </h5>
        )}
        <button className="btn btn-sm btn-light" onClick={() => setOpen(!open)}>
          <i className="bi bi-list"></i>
        </button>
      </div>

      <ul className="nav flex-column">
        <li className="nav-item" onClick={() => navigate("/adminDashboard")}>
          <div className={`nav-link ${isActive("/adminDashboard") ? "active" : ""}`}>
            <i className="bi bi-house"></i>
            {open && <span className="ms-2">Dashboard</span>}
          </div>
        </li>

        <li className="nav-item" onClick={() => navigate("/adminDashboard/profile")}>
          <div className={`nav-link ${isActive("/adminDashboard/profile") ? "active" : ""}`}>
            <i className="bi bi-person-circle"></i>
            {open && <span className="ms-2">My Profile</span>}
          </div>
        </li>

        <li className="nav-item" onClick={() => navigate("/adminDashboard/pending")}>
          <div className={`nav-link ${isActive("/adminDashboard/pending") ? "active" : ""}`}>
            <i className="bi bi-person-lines-fill"></i>
            {open && <span className="ms-2">Coach Approvals</span>}
          </div>
        </li>

        <li className="nav-item" onClick={() => navigate("/adminDashboard/unassigned")}>
          <div className={`nav-link ${isActive("/adminDashboard/unassigned") ? "active" : ""}`}>
            <i className="bi bi-people-fill"></i>
            {open && <span className="ms-2">Unassigned Clients</span>}
          </div>
        </li>

        <li className="nav-item" onClick={() => navigate("/adminDashboard/settings")}>
          <div className={`nav-link ${isActive("/adminDashboard/settings") ? "active" : ""}`}>
            <i className="bi bi-gear"></i>
            {open && <span className="ms-2">Settings</span>}
          </div>
        </li>

        <li className="nav-item" onClick={handleLogout}>
          <div className="nav-link text-danger">
            <i className="bi bi-box-arrow-right"></i>
            {open && <span className="ms-2">Logout</span>}
          </div>
        </li>
      </ul>
    </div>
  );
}
