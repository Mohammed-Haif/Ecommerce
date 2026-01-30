import React, { useContext } from "react";
import "./OrderSuccess.css";
import { StoreContext } from "../../components/Context/StoreContext";
import { useNavigate } from "react-router-dom";

const MyOrders = () => {
  const { loggedInUser } = useContext(StoreContext);
  const navigate = useNavigate();

  if (!loggedInUser) {
    return (
      <div className="orders-empty">
        <h2>Please log in to view your orders</h2>
        <button onClick={() => navigate("/login")}>Login</button>
      </div>
    );
  }

  const orders = loggedInUser.orders || [];

  return (
    <div className="orders-container">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <div className="orders-empty">
          <h3>No orders found</h3>
          <p>You haven’t placed any orders yet.</p>
          <button onClick={() => navigate("/")}>Shop Now</button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3>Order ID: {order.id}</h3>
                <span className="order-date">{order.date}</span>
              </div>
              <div className="order-body">
                {order.items.map((item) => (
                  <div key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} />
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <p>Qty: {item.qty}</p>
                      <p>₹{item.price * item.qty}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="order-footer">
                <p>
                  <strong>Total:</strong> ₹{order.total}
                </p>
                <span className={`order-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
