import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Rider = () => {
  const [vehicles, setVehicles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const navigate = useNavigate();

  const loadVehicles = async () => {
    try {
      const response = await axios.get("http://localhost:3000/vehicles");
      setVehicles(response.data.vehicleData);
      setFilteredVehicles(response.data.vehicleData);
    } catch (error) {
      console.error("Error loading vehicles:", error);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = vehicles.filter((vehicle) =>
      vehicle.nearestStation.toLowerCase().includes(term)
    );
    setFilteredVehicles(filtered);
  };

  const sendRequest = async (ownerId, plateNumber) => {
    const riderId = localStorage.getItem("id"); // Rider's email ID
    if (!riderId) {
      alert("Rider not logged in!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/send-request", {
        riderId,
        ownerId,
        plateNumber,
      });
      if (response.data.success) {
        alert("Request sent successfully!");
      } else {
        alert("Failed to send request.");
      }
    } catch (error) {
      console.error("Error sending request:", error);
      alert("Error sending request.");
    }
  };

  useEffect(() => {
    if(localStorage.getItem("isLoggedIn")){
      if (localStorage.getItem("role") === "rider") {  
         loadVehicles(); 
      }else{
        navigate('/owner');
      }
    }else{
      navigate('/login')
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          Search for Vehicles
        </h2>
        <input
          type="text"
          placeholder="Enter starting point station"
          value={searchTerm}
          onChange={handleSearch}
          className="w-full px-4 py-2 mb-6 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        {filteredVehicles.length > 0 ? (
          filteredVehicles.map((vehicle) => (
            <div
              key={vehicle._id}
              className="bg-white shadow-md rounded-lg p-4 mb-4 border border-gray-200"
            >
              <p className="text-gray-700">
                <strong>Plate Number:</strong> {vehicle.plateNumber}
              </p>
              <p className="text-gray-700">
                <strong>Nearest Station:</strong> {vehicle.nearestStation}
              </p>
              <button
                onClick={() =>
                  sendRequest(vehicle.owner_id, vehicle.plateNumber)
                }
                className="mt-3 px-4 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition-colors"
              >
                Send Request
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-600 text-center">
            No vehicles available for the specified station.
          </p>
        )}
      </div>
    </div>
  );
};

export default Rider;
