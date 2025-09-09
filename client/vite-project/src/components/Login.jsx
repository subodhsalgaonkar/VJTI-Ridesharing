import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/login", {
        Email,
        Password,
      });

      if (response.status === 200) {
        alert("Login successful!");
        const user = response.data.user;

        if (user.role === "rider") {
          localStorage.setItem("isLoggedIn", true);
          localStorage.setItem("role", user.role);
          localStorage.setItem("id", user._id);
          navigate("/rider");
        } else if (user.role === "owner") {
          localStorage.setItem("isLoggedIn", true);
          localStorage.setItem("role", user.role);
          localStorage.setItem("id", user._id);
          navigate("/owner");
        }
      } else {
        alert("Login failed!");
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert(
        `Error: ${error.response.data.message}`
      );
    }
  };

  const handleNavigation = () => {
    navigate("/signup");
  };

  return (
    <div className="flex items-center justify-center min-h-screen  bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold text-center text-teal-600 mb-6">
          Login
        </h2>
        <div className="mb-4">
          <label
            htmlFor="Email"
            className="block text-gray-700 font-medium mb-2"
          >
            VJTI Email ID
          </label>
          <input
            type="email"
            id="Email"
            placeholder="Enter your email"
            value={Email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="Password"
            className="block text-gray-700 font-medium mb-2"
          >
            Password
          </label>
          <input
            type="password"
            id="Password"
            placeholder="Enter your password"
            value={Password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-teal-500 text-white font-medium py-2 px-4 rounded hover:bg-teal-600 transition"
        >
          Login
        </button>
        <p className="text-center text-sm text-gray-600 mt-4">
          New User?{" "}
          <span
            onClick={handleNavigation}
            className="text-teal-500 cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
