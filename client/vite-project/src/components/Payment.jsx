import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import axios from "axios";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { formData } = location.state || {};

  if (!formData) {
    navigate("/signup");
    return null;
  }

  const handlePayment = async () => {
    // Create PDF receipt
    const doc = new jsPDF();
    doc.text("Payment Receipt", 20, 20);
    doc.text(`Name: ${formData.name}`, 20, 30);
    doc.text(`Registration No: ${formData.regNo}`, 20, 40);
    doc.text(`Email: ${formData.email}`, 20, 50);
    doc.text(`Amount Paid: Rs. 20`, 20, 60);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 70);
    doc.save("payment_receipt.pdf");

    try {
      // Simulate API call to complete the signup process
      await axios.post("http://localhost:3000/signup", formData);
      alert("Signup successful!");
      navigate("/login");
    } catch (error) {
      console.error("Error during signup:", error);
      alert("Signup failed. Please try again.");
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-lg mt-10">
      <h1 className="text-2xl font-semibold mb-6">Payment Information</h1>
      <p className="mb-6">
        Pay a fixed fee of Rs. 20 to complete your registration.
      </p>

      <div className="mb-4">
        <label htmlFor="cardType" className="block text-gray-700">
          Card Type:
        </label>
        <select
          id="cardType"
          className="w-full p-3 border border-gray-300 rounded-md"
        >
          <option value="Credit">Credit</option>
          <option value="Debit">Debit</option>
        </select>
      </div>

      <div className="mb-4">
        <label htmlFor="cardNumber" className="block text-gray-700">
          Card Number:
        </label>
        <input
          type="text"
          id="cardNumber"
          maxLength="16"
          className="w-full p-3 border border-gray-300 rounded-md"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="nameOnCard" className="block text-gray-700">
          Name on Card:
        </label>
        <input
          type="text"
          id="nameOnCard"
          className="w-full p-3 border border-gray-300 rounded-md"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="expiryDate" className="block text-gray-700">
          Expiry Date:
        </label>
        <input
          type="month"
          id="expiryDate"
          className="w-full p-3 border border-gray-300 rounded-md"
          required
        />
      </div>

      <div className="mb-6">
        <label htmlFor="cvv" className="block text-gray-700">
          CVV:
        </label>
        <input
          type="text"
          id="cvv"
          maxLength="3"
          className="w-full p-3 border border-gray-300 rounded-md"
          required
        />
      </div>

      <button
        onClick={handlePayment}
        className="w-full p-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition duration-300"
      >
        Submit Payment
      </button>
    </div>
  );
};

export default Payment;
