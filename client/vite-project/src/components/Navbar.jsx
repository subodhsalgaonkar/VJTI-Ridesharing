import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="bg-teal-500 p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-white font-semibold">Ride Sharing</h1>
        <button
          onClick={handleLogout}
          className="bg-white text-teal-500 px-4 py-2 rounded hover:bg-gray-100"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
