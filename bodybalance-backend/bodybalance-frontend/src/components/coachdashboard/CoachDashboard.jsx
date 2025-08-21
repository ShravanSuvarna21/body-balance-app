import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useLocation, useNavigate, Routes, Route } from "react-router-dom";
import { Tooltip } from "react-tooltip";
import Swal from "sweetalert2";
import { fetchLoggedInUserDetails } from "../../slices/UserSlice";
import { fetchCoachStats } from "../../slices/CoachStatSlice";
import { fetchAssignedClients } from "../../slices/AssignedClientsSlice";
import CoachSidebar from "./CoachSidebar";
import PendingClient from "./PendingClients";
import AssignedClients from "./AssignedClients";
import TotalWorkouts from "./TotalWorkout";
import ClientWorkouts from "./ClientWorkouts";
import MyProfile from "./MyProfile";
import CreateWorkout from "./CreateWorkout";
import Settings from "./Settings"
import "bootstrap-icons/font/bootstrap-icons.css";
import "./coachDashboard.css";

export default function CoachDashboard() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { account, isLoggedIn, serverErr } = useSelector((state) => state.user);
 
  const {
    assignedClientsCount,
    pendingClientsCount,
    totalWorkouts,
    loading,
    error,
  } = useSelector((state) => state.coachStat);

  const { clients } = useSelector((state) => state.assignedClients);


  useEffect(() => {
    dispatch(fetchAssignedClients());
  }, [dispatch])

  useEffect(() => {
    //  const role=localStorage.getItem('token')
    //  console.log("roeldata",role)

    if ( localStorage.getItem('token') || account.role=='coach') {
        
      dispatch(fetchLoggedInUserDetails());
      dispatch(fetchCoachStats());
    }
  }, [dispatch]);

  useEffect(() => {
    const isNotifEnabled = localStorage.getItem("emailNotif") === "true";
    if (isNotifEnabled) {
      Swal.fire({
        title: "Welcome 👋",
        text: "You have notifications enabled!",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  }, []);

  // ✅ Guard while loading user or stats
  if (!account || loading) {
    return (
      <div className="d-flex justify-content-center align-items-center text-white" style={{ minHeight: "80vh" }}>
        <div className="spinner-border text-info" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <span className="ms-3">Fetching your dashboard...</span>
      </div>
    );
  }

  if (serverErr) return <p className="text-danger p-4">{serverErr}</p>;
  if (!account?.isApproved) {
    return (
      <p className="text-warning p-4">
        Your account is awaiting admin approval.
      </p>
    );
  }

  return (
    <div className="d-flex">
      <CoachSidebar />
      <div className="coach-main-content flex-grow-1">
        <div className="container-fluid px-5 py-4">
          {location.pathname === "/coachDashboard" && (
            <>
              <h3 className="text-white text-center fs-2 fw-semibold mb-2 fade-in typewriter">
                👋 Welcome back, <span className="text-info">{account?.name || "coach"}</span>!
              </h3>
              <p className="text-white text-center mb-4 fs-6">
                📅{" "}
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>

              {error ? (
                <p className="text-danger">{error}</p>
              ) : (
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
                  {/* Assigned Clients */}
                  <div
                    className="col"
                    onClick={() => navigate("/coachDashboard/assigned-clients")}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      className="card bg-dark text-white border-secondary shadow-sm text-center h-100"
                      data-tooltip-id="tooltip"
                      data-tooltip-content="Clients assigned to you"
                    >
                      <div className="card-body d-flex flex-column justify-content-center align-items-center">
                        <h5 className="text-gradient-client mb-2 fs-5">
                          Assigned Clients
                        </h5>
                        <p className="fs-3 fw-bold">{assignedClientsCount}</p>
                      </div>
                    </div>
                  </div>

                  {/* Pending Clients */}
                  <div
                    className="col"
                    onClick={() => navigate("/coachDashboard/pending-clients")}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      className="card bg-dark text-white border-secondary shadow-sm text-center h-100"
                      data-tooltip-id="tooltip"
                      data-tooltip-content="Clients waiting for your approval"
                    >
                      <div className="card-body d-flex flex-column justify-content-center align-items-center">
                        <h5 className="text-gradient-pending mb-2 fs-5">
                          Pending Clients
                        </h5>
                        <p className="fs-3 fw-bold text-warning">
                          {pendingClientsCount}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Total Workouts */}
                  <div
                    className="col"
                    onClick={() => navigate("/coachDashboard/test-total-workouts")}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      className="card bg-dark text-white border-secondary shadow-sm text-center h-100"
                      data-tooltip-id="tooltip"
                      data-tooltip-content="Total workouts you created"
                    >
                      <div className="card-body d-flex flex-column justify-content-center align-items-center">
                        <h5 className="text-dark-green -pending mb-2 fs-5">Total Workouts</h5>
                        <p className="fs-3 fw-bold text-white">{totalWorkouts}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <Tooltip id="tooltip" place="top" style={{ zIndex: 9999 }} />
            </>
          )}

          {/* 🔙 Back button for sub-pages */}
          {location.pathname !== "/coachDashboard" && (
            <button
              className="btn btn-outline-light my-4"
              onClick={() => navigate("/coachDashboard")}
            >
              ← Back to Dashboard
            </button>
          )}

          {/* Sub Routes */}
          <Routes>
            <Route path="/" element={<></>} />
            <Route path="pending-clients" element={<PendingClient />} />
            <Route path="assigned-clients" element={<AssignedClients />} />
            <Route path="create-workout" element={<CreateWorkout />} />
            <Route path="client-workouts" element={<ClientWorkouts />} />
            <Route path="test-total-workouts" element={<TotalWorkouts />} />
               <Route path="settings" element={<Settings />} />
            <Route path="my-profile" element={<MyProfile />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
