import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function ClientSidebar() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path) => currentPath === path;

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your coach account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, logout",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setTimeout(() => {
          navigate("/", { replace: true });
        }, 1500);
      }
    });
  };

  return (
    <div
      className="fixed-sidebar text-white p-3"
      style={{ width: open ? "240px" : "70px" }}
    >
      <div className="d-flex justify-content-between align-items-center mb-3">
        {open && (
          <h5 className="sidebar-brand mb-0">
            🏋️ <span className="text-gradient">Client Dashboard</span>
          </h5>
        )}
        <button className="btn btn-sm btn-light" onClick={() => setOpen(!open)}>
          <i className="bi bi-list"></i>
        </button>
      </div>

      <ul className="nav flex-column">
        <li className="nav-item" onClick={() => navigate("/clientDashboard")}>
          <div className={`nav-link ${isActive("/clientDashboard") ? "active" : ""}`}>
            <i className="bi bi-house"></i>
            {open && <span className="ms-2">Dashboard</span>}
          </div>
        </li>

        {/* <li className="nav-item" onClick={() => navigate("/coachDashboard/pending-clients")}>
          <div className={`nav-link ${isActive("/coachDashboard/pending-clients") ? "active" : ""}`}>
            <i className="bi bi-hourglass-split"></i>
            {open && <span className="ms-2">Review Clients</span>}
          </div>
        </li> */}

        <li className="nav-item" onClick={() => navigate("/clientDashboard/my-profile")}>
          <div className={`nav-link ${isActive("/clientDashboard/my-profile") ? "active" : ""}`}>
            <i className="bi bi-person-circle" />
            {open && <span className="ms-2">My Profile</span>}
          </div>
        </li>

        <li className="nav-item" onClick={() => navigate("/clientDashboard/my-workouts")}>
          <div className={`nav-link ${isActive("/clientDashboard/my-workouts") ? "active" : ""}`}>
            <i className="bi bi-people-fill"></i>
            {open && <span className="ms-2"> my-workouts</span>}
          </div>
        </li>

        {/* <li className="nav-item" onClick={() => navigate("/coachDashboard/create-workout")}>
          <div className={`nav-link ${isActive("/coachDashboard/create-workout") ? "active" : ""}`}>
            <i className="bi bi-plus-square"></i>
            {open && <span className="ms-2">Workout Planner</span>}
          </div>
        </li> */}

        {/* Optional: Uncomment if you want workout history */}
        {/* 
        <li className="nav-item" onClick={() => navigate("/coachDashboard/client-workouts")}>
          <div className={`nav-link ${isActive("/coachDashboard/client-workouts") ? "active" : ""}`}>
            <i className="bi bi-list-check"></i>
            {open && <span className="ms-2">Workout History</span>}
          </div>
        </li>
        */}
        <li className="nav-item" onClick={() => navigate("/clientDashboard/settings")}>
          <div className={`nav-link ${isActive("/clientDashboard/settings") ? "active" : ""}`}>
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
