import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation, Routes, Route, Link } from "react-router-dom";
import Swal from "sweetalert2";
import ClientSidebar from "./ClientSidebar";
import MyProfile from "./MyProfile";
import MyWorkouts from "./MyWorkout";
import Settings from "./Settings";
import { fetchLoggedInUserDetails } from "../../slices/UserSlice";
import { fetchClientWorkouts } from "../../slices/ClientWorkoutSlice";
import "./clientDashboard.css";

export default function ClientDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { account, loading, serverErr } = useSelector((state) => state.user);
  const { workouts } = useSelector((state) => state.clientWorkouts);

  useEffect(() => {
    if (!account && localStorage.getItem("token")) {
      dispatch(fetchLoggedInUserDetails());
    }
  }, [account, dispatch]);

  useEffect(() => {
    dispatch(fetchClientWorkouts());
  }, [dispatch]);

  useEffect(() => {
    const isNotifEnabled = localStorage.getItem("emailNotif") === "true";
    if (location.pathname === "/clientDashboard" && isNotifEnabled) {
      Swal.fire({
        title: "Welcome 👋",
        text: "Notifications are enabled!",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  }, [location]);

  if (loading || !account) {
    return (
      <div className="d-flex justify-content-center align-items-center text-white" style={{ minHeight: "80vh" }}>
        <div className="spinner-border text-info" role="status" />
        <span className="ms-3">Loading Client Dashboard...</span>
      </div>
    );
  }

  if (serverErr) return <p className="text-danger p-4">{serverErr}</p>;

  const todayDate = new Date().toISOString().split("T")[0];
  const todayWorkout = workouts?.find((w) => new Date(w.date).toISOString().split("T")[0] === todayDate);

  return (
    <div className="d-flex client-dashboard-bg">
      <ClientSidebar />

      <div className="flex-grow-1 p-4 text-white">
        {location.pathname !== "/clientDashboard" && (
          <button className="btn btn-outline-light mb-4" onClick={() => navigate("/clientDashboard")}>
            ← Back to Dashboard
          </button>
        )}

        {location.pathname === "/clientDashboard" && (
          <>
            <div className="text-center mb-4">
             <h3 className="text-white text-center fs-2 fw-semibold mb-2 fade-in typewriter">
                👋 Welcome back, <span className="text-info">{account?.name || "client"}</span>!
              </h3>
              <p className="fs-5">
                📅{" "}
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="d-flex justify-content-center">
              <div className="today-workout-card text-center p-4 rounded-4 shadow bg-dark bg-opacity-75">
                <h4 className="text-warning mb-3 ">
                  ⚡ Today's Workout
                </h4>

                {todayWorkout ? (
                  <p className="text-white fs-5 text-white">
                    You have <strong>{todayWorkout.exercises.length}</strong> exercises to complete today. 💪
                  </p>
                ) : (
                  <p className="text-white fs-5 ">No workout assigned for today. Take a rest! 🧘</p>
                )}

                <Link
                  to="/clientDashboard/my-workouts"
                  className="btn btn-outline-warning mt-3 px-4 py-2 fw-semibold"
                >
                  View All Workouts
                </Link>
              </div>
            </div>
          </>
        )}

        <Routes>
          <Route path="my-profile" element={<MyProfile />} />
          <Route path="my-workouts" element={<MyWorkouts />} />
          <Route path="settings" element={<Settings />} />
          
        </Routes>
      </div>
    </div>
  );
}
