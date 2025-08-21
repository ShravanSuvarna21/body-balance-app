import React, { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

// Components
import Home from "./components/Home";
import Register from "./components/Register";
import Login from "./components/Login";
import AdminDashboard from "./components/admindashboard/AdminDashboard";
import CoachDashboard from "./components/coachdashboard/CoachDashboard";
import ClientDashboard from "./components/clientdashboard/ClientDashboard";
import EditProfiles from "./components/admindashboard/EditProfile";
import PrivateRoute from "./components/PrivateRoute";
import UnAuthorized from "./components/UnAuthorized";
import ClientWorkouts from "./components/coachdashboard/ClientWorkouts"; // adjust path if needed
import TotalWorkouts from "./components/coachdashboard/TotalWorkout";
// Thunks from UserSlice
import {
  fetchUserAccount,
  fetchLoggedInUserDetails, // ✅ IMPORTED CORRECTLY
} from "./slices/UserSlice";

function App( ) {
  const { isLoggedIn } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token) {
      
      if (role === "admin") {
        dispatch(fetchUserAccount());
      } else {
        dispatch(fetchLoggedInUserDetails()); // ✅ for coach and client
      }
    }
  }, []);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Admin routes */}
      <Route
        path="/adminDashboard/*"
        element={
          <PrivateRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/adminDashboard/edit-profile"
        element={
          <PrivateRoute allowedRoles={["admin"]}>
            <EditProfiles />
          </PrivateRoute>
        }
      />

      {/* Coach routes */}
      <Route
        path="/coachDashboard/*"
        element={
          <PrivateRoute allowedRoles={["coach"]}>
            <CoachDashboard />
          </PrivateRoute>
        }
      />

      {/* Client routes */}
      <Route
        path="/clientDashboard/*"
        element={
          <PrivateRoute allowedRoles={["client"]}>
            <ClientDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/coach/client/:id/workouts"
        element={
          <PrivateRoute>
            <ClientWorkouts />
          </PrivateRoute>
        }
      />
      <Route
        path="/coach/workouts"
        element={
          <PrivateRoute>
            <TotalWorkouts /> {/* or your workouts list component */}
          </PrivateRoute>
        }
      />
      <Route path="/access-denied" element={<UnAuthorized />} />
    </Routes>
  );
}

export default App;
import React from "react"; 
import Home from "./components/Home";
import { Route, Routes } from "react-router-dom";
// import { useSelector,useDispatch } from "react-redux";
import Account from "./components/Account";
import { useNavigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import Register from "./components/Register";
import Login from "./components/Login";
// import PrivateRoute from './components/PrivateRoute'
function App() {
//   const {isLoggedIn,data}=useSelector((state)=>{
//     return state.user
//   })
  return (
  <div>
<div></div>
<Home/>
  <NavBar />
  <Routes>
  <Route path="/register" element={<Register />} />
  <Route path="/login" element={<Login />} />
  <Route path="/account" element={<Account />} />
  
  </Routes>
  </div>
  );
}
export default App;
