import React, { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import Home from "./components/Home";
import Register from "./components/Register";
import Login from "./components/Login";
import AdminDashboard from "./components/admindashboard/AdminDashboard";
import CoachDashboard from "./components/coachdashboard/CoachDashboard";
import ClientDashboard from "./components/clientdashboard/ClientDashboard";
import EditProfiles from "./components/admindashboard/EditProfile";
import PrivateRoute from "./components/PrivateRoute";
import UnAuthorized from "./components/UnAuthorized";
import ClientWorkouts from "./components/coachdashboard/ClientWorkouts"; 
import TotalWorkouts from "./components/coachdashboard/TotalWorkout";

import {
  fetchUserAccount,
  fetchLoggedInUserDetails,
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
        dispatch(fetchLoggedInUserDetails());
      }
    }
  }, []);

  return (
    <Routes>
     
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />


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

     
      <Route
        path="/coachDashboard/*"
        element={
          <PrivateRoute allowedRoles={["coach"]}>
            <CoachDashboard />
          </PrivateRoute>
        }
      />

    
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
            <TotalWorkouts /> 
          </PrivateRoute>
        }
      />
      <Route path="/access-denied" element={<UnAuthorized />} />
    </Routes>
  );
}

export default App;
