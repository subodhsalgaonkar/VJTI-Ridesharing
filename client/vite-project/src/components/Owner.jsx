import React, { useEffect, useState } from "react";
import axios from "axios";

const Owner = () => {
  const [ownerData, setOwnerData] = useState({});
  const [vehicleData, setVehicleData] = useState({});
  const [availability, setAvailability] = useState(false);

  const ownerId = localStorage.getItem("id");

  const loadOwnerDetails = async () => {
    try {
      const response = await axios.post("http://localhost:3000/owner", {
        ownerId,
      });

      setOwnerData(response.data.userData);
      setVehicleData(response.data.vehicleData);
      setAvailability(response.data.vehicleData.isAvailable);
    } catch (error) {
      console.error("Failed to load owner details:", error);
    }
  };

  const handleUpdate = async () => {
    try {
      const response = await axios.post("http://localhost:3000/update", {
        ownerId,
        availability,
      });

      if (response.status === 200) {
        alert("Update Successful");
        await loadOwnerDetails();
      } else {
        alert("Something went wrong, please try again");
      }
    } catch (error) {
      console.error("Update failed:", error);
      alert("An error occurred while updating availability.");
    }
  };

  useEffect(() => {
    loadOwnerDetails();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Owner Details
        </h2>
        <div className="mb-4">
          <p className="text-gray-700">
            <strong>Name:</strong> {ownerData.name}
          </p>
          <p className="text-gray-700">
            <strong>Reg ID:</strong> {ownerData.regNo}
          </p>
          <p className="text-gray-700">
            <strong>Email:</strong> {ownerData.email}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6 mb-6">
        <h3 className="text-xl font-medium text-gray-800 mb-4">
          Vehicle Details
        </h3>
        <div className="mb-4">
          <p className="text-gray-700">
            <strong>Vehicle Plate No.:</strong> {vehicleData.plateNumber}
          </p>
          <p className="text-gray-700">
            <strong>Start Location:</strong> {vehicleData.nearestStation}
          </p>
          <p className="text-gray-700">
            <strong>Available for Pooling:</strong>{" "}
            {vehicleData.isAvailable ? "Yes" : "No"}
          </p>
        </div>

        <div className="flex items-center mb-4">
          <label className="mr-3 text-gray-700 font-semibold">
            Update Availability:
          </label>
          <select
            className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
            value={availability}
            onChange={(e) => setAvailability(e.target.value === "true")}
          >
            <option value={true}>Yes</option>
            <option value={false}>No</option>
          </select>
        </div>

        <button
          onClick={handleUpdate}
          className="px-6 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition-colors"
        >
          Update Availability
        </button>
      </div>
    </div>
  );
};

export default Owner;
