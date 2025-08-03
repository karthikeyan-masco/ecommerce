
import React, { useEffect, useState } from "react";
import axios from "axios";

const Admin = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchAdminOrders = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get("http://localhost:5000/api/admin/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch admin orders. Are you an admin?");
      }
    };

    fetchAdminOrders();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Orders Dashboard</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="border p-4 mb-4">
            <h3 className="text-lg font-semibold">Order #{order._id}</h3>
            <p><strong>User:</strong> {order.user?.email || "N/A"}</p>
            <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
            <ul className="list-disc list-inside">
              {order.items.map((item, idx) => (
                <li key={idx}>
                  {item.name} - {item.quantity} x ${item.price}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default Admin;