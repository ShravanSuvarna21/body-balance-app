import { useState } from "react";
import Swal from "sweetalert2";
import { isEmail } from "validator";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  fetchLogInAccount,
  fetchLoggedInUserDetails,
} from "../slices/UserSlice";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [clientErrors, setClientErrors] = useState({});
  const [serverErrors, setServerErrors] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};

    if (email.trim().length === 0) {
      errors.email = "email is required";
    } else if (!isEmail(email)) {
      errors.email = "email is invalid";
    } else if (email.includes("@gamil.com")) {
      errors.email = "Email must be in a valid format";
    }

    if (password.trim().length === 0) {
      errors.password = "password is required";
    } else if (password.trim().length < 8 || password.trim().length > 128) {
      errors.password = "password should be between 8 to 128 characters";
    }

    if (Object.keys(errors).length > 0) {
      setClientErrors(errors);
    } else {
      try {
        const formData = { email, password };
        setEmail("");
        setPassword("");
        await dispatch(fetchLogInAccount(formData)).unwrap();
        const account = await dispatch(fetchLoggedInUserDetails()).unwrap();

        if (!account.isApproved) {
          Swal.fire({
            icon: "info",
            title: "Awaiting Approval",
            text: "Your account is not yet approved by Admin. Please wait.",
            timer: 1500,
            showConfirmButton: false,
          });
          return navigate("/", { replace: true });
        }

        if (account.role === "admin") {
          Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: `Welcome back, ${account.name}!`,
            text: "Loading dashboard...",
            showConfirmButton: false,
            timer: 1500,
            timerProgressBar: true,
            customClass: { popup: "my-toast" },
            didOpen: (toast) => {
              toast.onmouseenter = Swal.stopTimer;
              toast.onmouseleave = Swal.resumeTimer;
            },
          });
          setTimeout(() => navigate("/adminDashboard", { replace: true }), 1500);
        } else if (account.role === "coach") {
          Swal.fire({
            toast: true,
            position: "top-end",
            icon: "info",
            title: `Welcome Coach ${account.name}!`,
            text: "Redirecting to your dashboard...",
            showConfirmButton: false,
            timer: 1500,
            timerProgressBar: true,
            customClass: { popup: "my-toast-light" },
            didOpen: (toast) => {
              toast.onmouseenter = Swal.stopTimer;
              toast.onmouseleave = Swal.resumeTimer;
            },
          });
          setTimeout(() => navigate("/coachDashboard", { replace: true }), 1500);
        } else if (account.role === "client") {
          Swal.fire({
            toast: true,
            position: "top-end",
            icon: "info",
            title: `Hello ${account.name}`,
            text: "Loading your personal dashboard...",
            showConfirmButton: false,
            timer: 1500,
            timerProgressBar: true,
            customClass: { popup: "my-toast-client" },
            didOpen: (toast) => {
              toast.onmouseenter = Swal.stopTimer;
              toast.onmouseleave = Swal.resumeTimer;
            },
          });
          setTimeout(() => navigate("/clientDashboard", { replace: true }), 1500);
        }
      } catch (err) {
        const errorMsg =
          err.response?.data?.Notice ||
          err.response?.data?.error ||
          err.message ||
          "Something went wrong";

        if (errorMsg.includes("Email or Password is invalid")) {
          Swal.fire({
            icon: "error",
            title: "Login Failed",
            text: "Email or Password is incorrect. Please try again.",
          });
        } else if (errorMsg.includes("Email not registered")) {
          Swal.fire({
            icon: "warning",
            title: "Account Not Found",
            text: "Please register first.",
            footer: '<a href="/register">Go to Registration</a>',
          });
        } else if (errorMsg.includes("not yet approved")) {
          Swal.fire({
            icon: "info",
            title: "Approval Pending",
            text: "Your account is waiting for admin approval.",
          });
        } else {
          Swal.fire({
            icon: "error",
            title: errorMsg,
            footer: '<a href="#">Why do I have this issue?</a>',
          });
        }

        setServerErrors(errorMsg);
        navigate("/", { replace: true });
      }
    }
  };

  return (
    
      <div className="form-container w-110 mx-2" style={{ maxWidth: "420px" }}>
        <h2 className="text-center mb-4 gradient-text">Welcome Back</h2>

        {serverErrors && (
          <ul className="mb-3 text-danger small ps-3">
            {Array.isArray(serverErrors) ? (
              serverErrors.map((err, i) => <li key={i}>{err.msg}</li>)
            ) : (
              <li>{serverErrors}</li>
            )}
          </ul>
        )}

        <form className="form-input" onSubmit={handleSubmit}>
          <input
            type="email"
            name="real-email"
            autoComplete="off"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="form-control mb-2"
          />
          {clientErrors.email && (
            <small className="text-danger d-block">{clientErrors.email}</small>
          )}

          <input
            type="password"
            name="real-password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="form-control mb-3"
          />
          {clientErrors.password && (
            <small className="text-danger d-block">{clientErrors.password}</small>
          )}

          <button type="submit" className="w-100 py-2 btn gradient-btn">
            Sign In
          </button>
        </form>
      </div>
   
  );
}
