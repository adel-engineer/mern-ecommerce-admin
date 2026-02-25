import { useEffect, useState } from "react";
import API from "../api";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/admin");

      console.log("Admin Orders Response:", res.data); // 🔥 DEBUG

      setOrders(res.data);
    } catch (error) {
      console.error("Admin fetch error:", error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-10">Loading...</div>;
  }


  const downloadCSV = async () => {
  try {
    const response = await API.get("/orders/admin/export", {
      responseType: "blob"
    });

    const blob = new Blob([response.data], {
      type: "text/csv"
    });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", "orders.csv");

    document.body.appendChild(link);
    link.click();
    link.remove();

  } catch (error) {
    console.error("Download failed", error);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8">Admin Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map(order => (
          <div
            key={order._id}
            className="bg-white p-6 mb-6 rounded-xl shadow-md"
          >
            <h2 className="font-bold">Order ID: {order._id}</h2>
            <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
            <p>Status: {order.status}</p>

            <h3 className="mt-4 font-semibold">Customer</h3>
            <p>Name: {order.user?.name}</p>
            <p>Email: {order.user?.email}</p>
            <p>Phone: {order.shippingInfo?.phone}</p>
            <p>City: {order.shippingInfo?.city}</p>

            <h3 className="mt-4 font-semibold">Items</h3>
            {order.items.map((item, index) => (
              <div key={index}>
                {item.name} × {item.quantity} — ${item.price}
              </div>
            ))}

            <h2 className="mt-4 font-bold">
              Total: ${order.totalAmount}
            </h2>
                          <button
  onClick={downloadCSV}
  className="mb-6 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
>
  Export Orders CSV
</button>
          </div>
          
        ))
      )}
    </div>
  );
}

export default AdminOrders;