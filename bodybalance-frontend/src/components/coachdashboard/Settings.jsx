import React, { useState } from "react";
import Swal from "sweetalert2";


export default function Settings() {
  const [emailNotif, setEmailNotif] = useState(() => {
    return localStorage.getItem("emailNotif") === "true";
  });

  const handleNotifToggle = (e) => {
    const enabled = e.target.checked;
    setEmailNotif(enabled);
    localStorage.setItem("emailNotif", enabled);

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `Email notifications ${enabled ? "enabled" : "disabled"}`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  const handleReset = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will reset your preferences but keep you logged in.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, reset!",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("emailNotif");
        localStorage.removeItem("i18nextLng");
        window.location.reload();
      }
    });
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card settings-card slide-in-settings">
        <div className="card-header d-flex justify-content-between align-items-center text-warning border-bottom border-secondary" style={{ backgroundColor: "#21262d" }}>
          <h5 className="mb-0">🔔 Notifications</h5>
        </div>
        <div className="card-body text-warning">
          <div className="form-check form-switch mb-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="emailNotif"
              checked={emailNotif}
              onChange={handleNotifToggle}
            />
            <label className="form-check-label" htmlFor="emailNotif">
              Enable Email Notifications
            </label>
          </div>
        </div>

        <div className="card-header d-flex justify-content-between align-items-center text-danger border-bottom border-secondary" style={{ backgroundColor: "#21262d" }}>
          <h5 className="mb-0">🧹 Reset</h5>
        </div>
        <div className="card-body">
          <button
            className="btn btn-outline-danger rounded-pill fw-semibold px-4 py-2"
            onClick={handleReset}
          >
            🔄 Reset Preferences
          </button>
          <p className="text-#fff mt-2 " style={{ fontSize: "0.9rem" }}>
            This won't log you out or delete your profile.
          </p>
        </div>
      </div>
    </div>
  );
}
