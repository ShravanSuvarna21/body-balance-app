import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchLoggedInUserDetails } from "../../slices/UserSlice";

// Reusable profile display field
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
console.log("acbcq",account)
  // 🟢 Fetch account only once
  useEffect(() => {
    if (!account || Object.keys(account).length === 0) {
      dispatch(fetchLoggedInUserDetails());
    }
  }, [dispatch]);

  // 🔴 Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && account && Object.keys(account).length === 0) {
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
          maxWidth: "520px",
          backgroundColor: "#161b22",
          border: "1px solid #30363d",
          color: "#ffffff",
        }}
      >
        {/* Header */}
        <div
          className="d-flex align-items-center justify-content-between card-header"
          style={{
            backgroundColor: "#21262d",
            borderBottom: "1px solid #30363d",
          }}
        >
          <h4 className="mb-0">
            <i className="bi bi-person-circle me-2 text-info"></i>
            <span className="text-gradient">Coach Profile</span>
          </h4>
        </div>

        {/* Body */}
        <div className="card-body text-start">
          <div className="text-center mb-3">
            <img
              src={`https://ui-avatars.com/api/?name=${account?.name || "Coach"}&background=0D8ABC&color=fff`}
              alt="Coach Avatar"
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
            <span className="badge bg-success text-uppercase">{account?.role}</span>
          </p>
          <ProfileField icon="bi-telephone-fill" label="Contact" value={account?.contact} />

          {/* Professional Info */}
          <hr className="my-3" style={{ borderColor: "#444" }} />
          <h6 className="text-info mb-3">Professional Details</h6>
          <ProfileField icon="bi-briefcase-fill" label="Experience" value={account?.experience} />
          <ProfileField icon="bi-lightbulb-fill" label="Specialization" value={account?.specialization} />
          <ProfileField
            icon="bi-patch-check-fill"
            label="Certifications"
            value={
              Array.isArray(account?.certifications)
                ? account.certifications.join(", ")
                : account?.certifications || "Not provided"
            }
          />

          {/* Status */}
          <p className="mt-3">
            <strong>
              <i className="bi bi-shield-check me-2 text-info"></i> Status:
            </strong>{" "}
            {account?.isApproved ? (
              <span className="text-success">✅ Approved</span>
            ) : (
              <span className="text-warning">⏳ Pending Approval</span>
            )}
          </p>

          {/* Last Updated */}
          {account?.updatedAt && (
            <ProfileField
              icon="bi-clock-history"
              label="Last Updated"
              value={new Date(account.updatedAt).toLocaleString()}
              muted
            />
          )}

          {/* Completion Progress */}
          <hr className="my-3" style={{ borderColor: "#444" }} />
          <div>
            <label htmlFor="progressBar" className="form-label text-light">
              Profile Completion{" "}
              <i
                className="bi bi-info-circle text-secondary"
                title="Complete your name, email, and contact to reach 100%"
              ></i>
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
