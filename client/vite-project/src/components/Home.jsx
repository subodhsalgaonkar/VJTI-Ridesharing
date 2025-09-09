import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleNavLogin = () => {
    navigate("/login");
  };

  const handleNavSignup = () => {
    navigate("/signup");
  };

  useEffect(() => {
    console.log("New request");
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-tr from-white to-emerald-200">
      <h1 className="text-4xl font-bold text-teal-600 mb-4">
        Welcome to VJTI RideSharing
      </h1>
      <p className="text-lg text-gray-700 mb-6 font-sans">
        Start your journey today!!!
      </p>
      <div className="space-x-4">
        <button
          onClick={handleNavLogin}
          className="px-6 py-2 bg-teal-500 text-white rounded-md shadow-md hover:bg-teal-600 transition duration-300"
        >
          Login
        </button>
        <button
          onClick={handleNavSignup}
          className="px-6 py-2 bg-teal-500 text-white rounded-md shadow-md hover:bg-teal-600 transition duration-300"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Home;
