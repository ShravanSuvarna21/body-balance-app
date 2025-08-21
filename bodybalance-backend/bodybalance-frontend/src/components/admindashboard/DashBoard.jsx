  import { useEffect, useState } from "react";
  import { useDispatch, useSelector } from "react-redux";
  import { fetchDashboardStats } from "../../slices/DashboardSlice";
  import "bootstrap-icons/font/bootstrap-icons.css";
  import { Tooltip } from "react-tooltip";
  import { useNavigate, useLocation } from "react-router-dom";
  import Swal from "sweetalert2";

  import AllUsers from "./AllUsers";
  import ApprovedCoaches from "./ApprovedCoaches";
  import AllClients from "./AllClients";
  import PendingCoach from "./PendingCoach";
  import UnassignedClient from "./UnassignedClient";

  export default function DashBoard() {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { stats, loading, error } = useSelector((state) => state.dashboard);

    // 🔽 New filter state
    const [selectedFilter, setSelectedFilter] = useState("all");

    useEffect(() => {
      dispatch(fetchDashboardStats(selectedFilter)); // 🔄 Hook into Redux (optional if backend supports it)
    }, [dispatch, selectedFilter]);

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

    if (loading) return <p className="text-white">Loading stats...</p>;
    if (error) return <p className="text-danger">{error}</p>;

    return (
      <div className="row">
        
        {stats && (
          <>
            {location.pathname === "/adminDashboard" && (
              <>
                <h3 className="text-white text-center fs-2 fw-semibold mb-2 fade-in typewriter">
                  👋 Welcome back, <span className="text-info">admin</span>!
                </h3>
                <p className="text-white text-center mb-3 fs-6">
                  📅{" "}
                  {new Date().toLocaleDateString("en-IN", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>

              </>
            )}

            {/* ✅ Show summary cards only on the main dashboard route */}
            {location.pathname === "/adminDashboard" && (
              <div className="container mt-3">
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
                  {/* Total Users */}
                  <div
                    className="col-md-4"
                    onClick={() => navigate("/adminDashboard/users")}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="card bg-dark text-white border-secondary shadow-sm">
                      <div className="card-body text-center">
                        <div className="d-flex justify-content-center align-items-center gap-2 mb-2 fs-5 fw-semibold">
                          <i
                            className="bi bi-people-fill text-info fs-5"
                            data-tooltip-id="tooltip"
                            data-tooltip-content="Total registered users"
                          />
                          <span className="text-gradient-users">Total Users</span>
                        </div>
                        <p className="fs-3 fw-bold text-light">{stats.totalUsers}</p>
                      </div>
                    </div>
                  </div>

          
                  <div
                    className="col-md-4"
                    onClick={() => navigate("/adminDashboard/coaches")}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="card bg-dark text-white border-secondary shadow-sm">
                      <div className="card-body text-center">
                        <div className="d-flex justify-content-center align-items-center gap-2 mb-2 fs-5 fw-semibold">
                          <i
                            className="bi bi-person-gear text-dark-green fs-5"
                            data-tooltip-id="tooltip"
                            data-tooltip-content="Approved coaches"
                          />
                        <span className="text-gradient-coach">Total Coaches</span>

                        </div>
                        <p className="fs-3 fw-bold text-light">{stats.totalCoaches}</p>
                      </div>
                    </div>
                  </div>

                
                  <div
                    className="col-md-4"
                    onClick={() => navigate("/adminDashboard/pending")}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="card bg-dark text-white border-secondary shadow-sm">
                      <div className="card-body text-center">
                        <div className="d-flex justify-content-center align-items-center gap-2 mb-2 fs-5 fw-semibold">
                          <i
                            className="bi bi-hourglass-split text-warning fs-5"
                            data-tooltip-id="tooltip"
                            data-tooltip-content="Pending coaches"
                          />
                          <span className= "text-gradient-pending">Pending Coaches</span>
                        </div>
                        <p className="fs-3 fw-bold text-warning">{stats.pendingCoaches}</p>
                      </div>
                    </div>
                  </div>

                  {/* Total Clients */}
                  <div
                    className="col-md-4"
                    onClick={() => navigate("/adminDashboard/clients")}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="card bg-dark text-white border-secondary shadow-sm">
                      <div className="card-body text-center">
                        <div className="d-flex justify-content-center align-items-center gap-2 mb-2 fs-5 fw-semibold">
                          <i
                            className="bi bi-person-check text-primary fs-5"
                            data-tooltip-id="tooltip"
                            data-tooltip-content="All clients"
                          />
                          <span className="text-gradient-client">Total Clients</span>
                        </div>
                        <p className="fs-3 fw-bold text-light">{stats.totalClients}</p>
                      </div>
                    </div>
                  </div>

                  {/* Unassigned Clients */}
                  <div
                    className="col-md-4"
                    onClick={() => navigate("/adminDashboard/unassigned")}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="card bg-dark text-white border-secondary shadow-sm">
                      <div className="card-body text-center">
                        <div className="d-flex justify-content-center align-items-center gap-2 mb-2 fs-5 fw-semibold">
                          <i
                            className="bi bi-person-exclamation text-danger fs-5"
                            data-tooltip-id="tooltip"
                            data-tooltip-content="Unassigned clients"
                          />
                          <span className="text-gradient-unassigned">Unassigned Clients</span>
                        </div>
                        <p className="fs-3 fw-bold text-danger">{stats.unassignedClients}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <Tooltip id="tooltip" place="top" style={{ zIndex: 9999 }} />

            <div className="container mt-5">
              {/* Back button for subpages */}
                {location.pathname !== "/adminDashboard" && (
                  <button
                    className="btn btn-outline-light mb-4"
                    onClick={() => navigate("/adminDashboard")}
                  >
                    ← Back to Dashboard
                  </button>
                )}

                {/* Render detail views */}
                {location.pathname === "/adminDashboard/users" && <AllUsers />}
                {location.pathname === "/adminDashboard/coaches" && <ApprovedCoaches />}
                {location.pathname === "/adminDashboard/clients" && <AllClients />}
                {location.pathname === "/adminDashboard/pending" && <PendingCoach />}
                {location.pathname === "/adminDashboard/unassigned" && <UnassignedClient />}
              </div>
            </>
          )}
        </div>
    );
  }
