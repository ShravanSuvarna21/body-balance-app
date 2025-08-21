import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { fetchLoggedInUserDetails } from "../../slices/UserSlice";
import PendingCoach from "./PendingCoach";
import UnassignedClient from "./UnassignedClient";
import AdminSidebar from "./AdminSidebar";
import DashBoard from "./DashBoard";
import MyProfile from "./MyProfile";
import EditProfiles from "./EditProfile";
import Settings from "./Settings";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const location = useLocation();
  const path = location.pathname;

  const { account, isLoggedIn, serverErr } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchLoggedInUserDetails());
  }, [dispatch]);

  if (!isLoggedIn) return <p className="text-center mt-5">You are not logged in.</p>;
  if (serverErr) return <p className="text-center text-danger mt-5">{serverErr}</p>;

 const renderContent = () => {
  if (path === "/adminDashboard" || path === "/adminDashboard/") return <DashBoard />;
  if (path === "/adminDashboard/profile") return <MyProfile />;
  if (path === "/adminDashboard/pending") return <PendingCoach />;
  if (path === "/adminDashboard/unassigned") return <UnassignedClient />;
  if (path === "/adminDashboard/settings") return <Settings />;
  if (path === "/adminDashboard/edit-profile") return <EditProfiles />;
  return <DashBoard />; // fallback
};

  return (
    <div className="d-flex">
      <div className="fixed-sidebar">
        <AdminSidebar />
      </div>
      <div className="flex-grow-1 p-4" style={{ minHeight: "100vh", color: "#ffffff" }}>
        {renderContent()}
      </div>
    </div>
  );
}
