import React, { useState } from "react";
import "./LoginStyle.css";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [formInput, setFormInput] = useState({
    email: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormInput((previousValue) => ({
      ...previousValue,
      [name]: value,
    }));
  };

  const BASE_URL = "https://typescript-auth-d8zb.onrender.com/api/users";

  const handleButtonClick = async () => {
    try {
      setErrorMessage("");
      setSuccessMessage("");

      const response = await axios.post(
        `${BASE_URL}/login`,
        {
          email: formInput.email,
          password: formInput.password,
        },
        { headers: { "Content-Type": "application/json" } }
      );

      setSuccessMessage("Login successful! Redirecting...");
      console.log("Login response:", response.data);

      if (response.data.token) {
        localStorage.setItem("authToken", response.data.token);
      }

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (error) {
      console.error("Error response:", error.response?.data);
      if (error.response && error.response.data) {
        setErrorMessage(
          error.response.data.message || "Login failed. Try again."
        );
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="login-container">
      <h3>Login</h3>
      <form>
        <div className="form_Info">
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formInput.email}
            onChange={handleChange}
          />
        </div>
        <div className="form_Info">
          <input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={formInput.password}
            onChange={handleChange}
          />
        </div>

        {errorMessage && <p className="error">{errorMessage}</p>}
        {successMessage && <p className="success">{successMessage}</p>}

        <button type="button" className="btn" onClick={handleButtonClick}>
          Login
        </button>

        <div className="links">
          <NavLink to={"/"} className="link">
            I don't have an account
          </NavLink>
        </div>
      </form>
    </div>
  );
};

export default Login;
