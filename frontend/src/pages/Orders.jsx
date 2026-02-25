import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Checkout() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "cash",
    cardNumber: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/orders/checkout", form);
      alert("Order placed successfully ✅");
      navigate("/orders");
    } catch (error) {
      alert("Checkout failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold mb-6">
          Checkout
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            onChange={handleChange}
            required
            className="w-full p-2 border rounded"
          />

          <select
            name="paymentMethod"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          >
            <option value="cash">Cash on Delivery</option>
            <option value="card">Credit Card</option>
          </select>

          {form.paymentMethod === "card" && (
            <input
              type="text"
              name="cardNumber"
              placeholder="Card Number"
              onChange={handleChange}
              required
              className="w-full p-2 border rounded"
            />
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
          >
            Confirm Order
          </button>

        </form>
      </div>
    </div>
  );
}

export default Checkout;