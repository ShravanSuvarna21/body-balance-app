<<<<<<< HEAD
import { useState, useEffect } from "react";
import { isEmail } from "validator";
import { useNavigate, Link } from "react-router-dom";
import axios from "./Axios";
import Swal from "sweetalert2";
import "../App.css";

=======
import { useState } from "react";
import { isEmail } from "validator";
import { useNavigate } from "react-router-dom";
import axios from "./Axios";
>>>>>>> ae0cd92ccb0b6db174ec67e887a7a9f0d4f6c69c
export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");
<<<<<<< HEAD
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [certifications, setCertifications] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const [isFirstUser, setIsFirstUser] = useState(false);
  const [clientErrors, setClientErrors] = useState({});
  const [serverErrors, setServerErrors] = useState(null);

  const navigate = useNavigate();

  // 🔍 Check if current user is the first user
  useEffect(() => {
    const checkFirstUser = async () => {
      try {
        const res = await axios.get("/user/check-first");
        setIsFirstUser(res.data.isFirstUser);
      } catch (err) {
        console.error("Error checking first user:", err);
      }
    };

    checkFirstUser();
  }, []);

  const showRoleDropdown = !isFirstUser;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};

    if (!name.trim()) errors.name = "Name is required";
    if (!email.trim()) errors.email = "Email is required";
    else if (!isEmail(email)) errors.email = "Invalid email";
    else if (email.includes("@gamil.com")) errors.email = "Email format is invalid";

    if (!password.trim()) errors.password = "Password is required";
    else if (password.length < 8 || password.length > 128) errors.password = "Password must be 8-128 characters";

    if (!contact.trim()) errors.contact = "Contact is required";
    else if (!/^\d{10}$/.test(contact)) errors.contact = "Contact must be 10 digits";

    if (!isFirstUser && !role.trim()) errors.role = "Role is required";

    if (role === "coach") {
      if (!experience.trim()) errors.experience = "Experience is required";
      if (!specialization.trim()) errors.specialization = "Specialization is required";
    }

    if (role === "client") {
      if (!height.trim()) errors.height = "Height is required";
      if (!weight.trim()) errors.weight = "Weight is required";
    }

    if (Object.keys(errors).length > 0) {
      setClientErrors(errors);
      return;
    }

    const formData = {
      name,
      email,
      password,
      contact,
      isActive: true,
      isApproved: true,
      assignedCoach: "coachId",
      ...(role === "coach" && { experience, specialization, certifications }),
      ...(role === "client" && { height, weight }),
      ...(isFirstUser && { role: "admin" }),
      ...(!isFirstUser && { role })
    };

    try {
      await axios.post("/user/register", formData);
      Swal.fire({
        icon: "success",
        title: "Registered successfully",
        toast: true,
        timer: 1500,
        showConfirmButton: false,
        position: "top-end",
      });
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const backendErrors = err.response?.data?.errors;
      setClientErrors(backendErrors || { general: "Something went wrong." });
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div className="form-container w-100 mx-3" style={{ maxWidth: "420px" }}>
        <h2 className="text-center mb-4 gradient-text">Create Your Account</h2>

        {serverErrors && (
          <ul className="mb-3 text-danger small ps-3">
            {serverErrors.map((err, i) => (
              <li key={i}>{err.msg}</li>
            ))}
          </ul>
        )}

        <form className="form-input" onSubmit={handleSubmit}>
=======
  const [clientErrors, setClientErrors] = useState({});
  const [serverErrors, setServerErrors] = useState(null);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (name.trim().length === 0) {
      errors.name = "name is required";
    }
    if (email.trim().length === 0) {
      errors.email = "email is required";
    } else if (!isEmail(email)) {
      errors.email = "email is invalid";
    }

    if (password.trim().length === 0) {
      errors.password = "password is required";
    } else if (password.trim().length < 8 || password.trim().length > 128) {
      errors.password = "password should be between 8 to 128 characters";
    }
    if (contact.trim().length === 0) {
      errors.contact = "contact is required";
    }
    if (Object.keys(errors).length > 0) {
      setClientErrors(errors);
    } else {
      const formData = {
        name: name,
        email: email,
        password: password,
        contact: contact,
        role: "admin", // or "coach"
        isActive: true,
        isApproved: true,
      };
      console.log("Submitting:", formData);
      try {
        const response = await axios.post("/user/register", formData);
        console.log(response.data);
        navigate("/login");
      } catch (err) {
        console.log(err.response.data);
        setServerErrors(err.response.data.error);
        setClientErrors({});
        
      }
    }
  };
  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded shadow">
      <h2>Register here</h2>
      {serverErrors && (
        <div>
          <ul>
            {serverErrors.map((err, i) => {
              return <li key={i}>{err.msg}</li>;
            })}
          </ul>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Enter Name</label> <br />
>>>>>>> ae0cd92ccb0b6db174ec67e887a7a9f0d4f6c69c
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
<<<<<<< HEAD
            placeholder="Full Name"
            className="form-control mb-2"
            autoComplete="off"
          />
          {clientErrors.name && <small className="text-danger d-block">{clientErrors.name}</small>}

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="form-control mb-2"
            autoComplete="off"
          />
          {clientErrors.email && <small className="text-danger d-block">{clientErrors.email}</small>}

=======
            id="name"
            placeholder="Enter Name"
            className="w-1/2 mb-3 p-2 rounded border"
          />
          {clientErrors.name && (
            <p className="text-red-500 text-sm mt-1"> {clientErrors.name} </p>
          )}
        </div>
        <div>
          <label htmlFor="email">Enter email</label> <br />
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            placeholder="Enter Email"
            className="w-1/2 mb-3 p-2 rounded border"
          />
          {clientErrors.email && (
            <p className="text-red-500 text-sm mt-1"> {clientErrors.email} </p>
          )}
        </div>
        <div>
          <label htmlFor="password">Enter password</label> <br />
>>>>>>> ae0cd92ccb0b6db174ec67e887a7a9f0d4f6c69c
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
<<<<<<< HEAD
            placeholder="Password"
            className="form-control mb-2"
            autoComplete="new-password"
          />
          {clientErrors.password && <small className="text-danger d-block">{clientErrors.password}</small>}

          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Contact"
            className="form-control mb-2"
            autoComplete="off"
          />
          {clientErrors.contact && <small className="text-danger d-block">{clientErrors.contact}</small>}

          {showRoleDropdown && (
            <div className="mb-2">
              <select value={role} onChange={(e) => setRole(e.target.value)} className="form-control">
                <option value="" hidden>Select role</option>
                <option value="coach">Coach</option>
                <option value="client">Client</option>
              </select>
              {clientErrors.role && <small className="text-danger d-block">{clientErrors.role}</small>}
            </div>
          )}

          {role === "coach" && (
            <>
              <input
                type="text"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="Experience (e.g., 5 years)"
                className="form-control mb-2"
              />
              {clientErrors.experience && <small className="text-danger d-block">{clientErrors.experience}</small>}

              <input
                type="text"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                placeholder="Specialization (e.g., Yoga)"
                className="form-control mb-2"
              />
              {clientErrors.specialization && <small className="text-danger d-block">{clientErrors.specialization}</small>}

              <textarea
                value={certifications}
                onChange={(e) => setCertifications(e.target.value)}
                placeholder="Certifications (optional)"
                className="form-control mb-2"
                rows={3}
              />
            </>
          )}

          {role === "client" && (
            <>
              <input
                type="text"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="Height (cm)"
                className="form-control mb-2"
              />
              {clientErrors.height && <small className="text-danger d-block">{clientErrors.height}</small>}

              <input
                type="text"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Weight (kg)"
                className="form-control mb-2"
              />
              {clientErrors.weight && <small className="text-danger d-block">{clientErrors.weight}</small>}
            </>
          )}

          <button type="submit" className="w-100 py-2 btn gradient-btn">Register</button>

          <p className="mt-4 text-sm text-center">
            Already have an account? <Link to="/login" className="text-cyan-400 hover:underline">Log in</Link>
          </p>
        </form>
      </div>
=======
            id="password"
            placeholder="Enter Password"
            className="w-1/2 mb-3 p-2 rounded border"
          />
          {clientErrors.password && (
            <p className="text-red-500 text-sm mt-1">
              {clientErrors.password}{" "}
            </p>
          )}
        </div>
        <label htmlFor="contact">Enter contact</label> <br />
        <input
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          id="contact"
          placeholder="Enter Contact"
          className="w-1/2 mb-3 p-2 rounded border"
        />
        {clientErrors.contact && (
          <p className="text-red-500 text-sm mt-1"> {clientErrors.contact} </p>
        )}
        <div>
          <button className="text-gray px-4 py-2 rounded mt-2 hover:bg-blue-800">
            submit
          </button>
        </div>
      </form>
>>>>>>> ae0cd92ccb0b6db174ec67e887a7a9f0d4f6c69c
    </div>
  );
}
