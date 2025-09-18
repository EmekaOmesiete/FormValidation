import React, { useState } from "react";
import "./SignUpStyle.css";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

const SignUp = () => {
  const [formInput, setFormInput] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    userName: "",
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
    let newErrors = { userName: "", email: "", password: "" };

    if (!formInput.userName.trim()) {
      newErrors.userName = "Username is required.";
    } else if (!formInput.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formInput.email)) {
      newErrors.email = "Invalid email format.";
    } else if (!formInput.password.trim()) {
      newErrors.password = "Password is required.";
    } else if (formInput.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);

    if (newErrors.userName || newErrors.email || newErrors.password) {
      return;
    }

    try {
      setErrorMessage("");
      setSuccessMessage("");

      const response = await axios.post(
        `${BASE_URL}/signup`,
        {
          userName: formInput.userName,
          email: formInput.email,
          password: formInput.password,
        },
        { headers: { "Content-Type": "application/json" } }
      );

      setSuccessMessage("Signup successful! Redirecting to login...");
      console.log("Signup response:", response.data);

      setFormInput({ userName: "", email: "", password: "" });
      setErrors({ userName: "", email: "", password: "" });

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      console.error("Signup error:", error.response?.data);
      if (error.response && error.response.data) {
        setErrorMessage(error.response.data.message || "Signup failed. Try again.");
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    }
  };

  const isFormValid =
    formInput.userName &&
    formInput.email &&
    formInput.password &&
    !errors.userName &&
    !errors.email &&
    !errors.password;

  return (
    <div className="signup-container">
      <h3>Sign Up Registration</h3>
      <form>
        <div className="form_Info">
          <input
            type="text"
            placeholder="Enter your username"
            name="userName"
            value={formInput.userName}
            onChange={handleChange}
            className={errors.userName ? "invalid" : ""}
          />
          {errors.userName && <p className="error">{errors.userName}</p>}
        </div>

        <div className="form_Info">
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formInput.email}
            onChange={handleChange}
            className={errors.email ? "invalid" : ""}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form_Info">
          <input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={formInput.password}
            onChange={handleChange}
            className={errors.password ? "invalid" : ""}
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        {errorMessage && <p className="error">{errorMessage}</p>}
        {successMessage && <p className="success">{successMessage}</p>}

        <button
          type="button"
          className="btn"
          onClick={handleButtonClick}
          disabled={!isFormValid}
        >
          Sign Up
        </button>

        <div className="links">
          <NavLink to={"/login"} className="link">
            I already have an account
          </NavLink>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
