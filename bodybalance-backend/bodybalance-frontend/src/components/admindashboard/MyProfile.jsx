import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchLoggedInUserDetails } from "../../slices/UserSlice"; // ✅ Adjust the path if needed

// Reusable field component
const ProfileField = ({ icon, label, value, muted = false }) => (
  <p className={muted ? "text-secondary small" : ""}>
    <strong>
      <i className={`bi ${icon} me-2 text-info`}></i> {label}:
    </strong>{" "}
    {value || "Not provided"}
  </p>
);

export default function MyProfile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { account, loading } = useSelector((state) => state.user);

  // ✅ Fetch account data on page load if missing
  useEffect(() => {
  if (!loading && Object.keys(account).length === 0) {
    navigate("/login"); // 🔄 Redirect only if no account data
  }
}, [loading, account, navigate]);

  // ✅ Redirect if not loading AND still no account (after refetch)
  useEffect(() => {
    if (!loading && (!account || Object.keys(account).length === 0)) {
      navigate("/login");
    }
  }, [loading, account, navigate]);

  if (loading || !account) {
    return <p className="text-white">Loading profile...</p>;
  }

  const completionFields = ["name", "email", "contact"];
  const completedCount = completionFields.filter((field) => account?.[field])?.length || 0;
  const profileCompletion = Math.round((completedCount / completionFields.length) * 100);

  return (
    <div className="container mt-4 d-flex justify-content-center">
      <div
        className="card shadow-lg fade-in profile-card"
        style={{
          width: "100%",
          maxWidth: "500px",
          backgroundColor: "#161b22",
          border: "1px solid #30363d",
          color: "#ffffff",
        }}
      >
        <div className="account-header d-flex align-items-center justify-content-between card-header" style={{ backgroundColor: "#21262d", borderBottom: "1px solid #30363d" }}>
          <h4 className="mb-0">
            <i className="bi bi-person-circle me-2 text-info"></i>
            Account Details
          </h4>
        </div>

        <div className="card-body text-start">
          <div className="text-center mb-3">
            <img
              src={`https://ui-avatars.com/api/?name=${account?.name || "User"}&background=0D8ABC&color=fff`}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/default-avatar.png";
              }}
              alt="Profile"
              className="rounded-circle"
              style={{ width: "80px", height: "80px", objectFit: "cover" }}
            />
          </div>

          <ProfileField icon="bi-person-fill" label="Name" value={account?.name} />
          <ProfileField icon="bi-envelope-fill" label="Email" value={account?.email} />
          <p>
            <strong>
              <i className="bi bi-award-fill me-2 text-info"></i> Role:
            </strong>{" "}
            <span className={`badge text-uppercase ${
              account?.role === "admin"
                ? "bg-danger"
                : account?.role === "coach"
                ? "bg-success"
                : "bg-primary"
            }`}>
              {account?.role}
            </span>
          </p>
          <ProfileField icon="bi-telephone-fill" label="Contact" value={account?.contact} />

          {account?.updatedAt && (
            <ProfileField
              icon="bi-clock-history"
              label={<span className="last-updated">Last Updated</span>}
              value={new Date(account.updatedAt).toLocaleString()}
            />
          )}

          {/* Profile Completion Progress */}
          <div className="mt-3">
            <label htmlFor="progressBar" className="form-label text-light">
              Profile Completion{" "}
              <i className="bi bi-info-circle text-secondary" title="Complete your name, email, and contact info to reach 100%"></i>
            </label>
            <div className="progress" style={{ height: "20px" }}>
              <div
                className="progress-bar bg-info"
                role="progressbar"
                style={{ width: `${profileCompletion}%` }}
                aria-valuenow={profileCompletion}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                {profileCompletion}%
              </div>
            </div>
          </div>

        
        </div>
      </div>
    </div>
  );
}
