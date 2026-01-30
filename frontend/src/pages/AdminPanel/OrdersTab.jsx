import React, { useContext } from "react";
import { AdminContext } from "../../components/Context/AdminContext";
import "./AdminPanel.css";

const OrdersTab = () => {
  const { orders } = useContext(AdminContext);

 
  const parseDate = (dateStr) => {
    const [datePart, timePart] = dateStr.split(", ");
    const [day, month, year] = datePart.split("/");
    return new Date(`${year}-${month}-${day} ${timePart}`);
  };

  const formatStatus = (status) => {
    if (status === "Processing" || status === "Pending") return "Success";
    return status;
  };


  const sortedOrders = orders
    ?.slice()
    ?.sort((a, b) => parseDate(b.date) - parseDate(a.date));

  return (
    <div className="orders-tab">
      <h2>Orders Management</h2>

      {!orders || orders.length === 0 ? (
        <p>No orders available.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>User</th>
              <th>Date</th>
              <th>Product Name</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Product</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {sortedOrders.map(order =>
              order.items.map((item, idx) => (
                <tr key={`${order.id}-${idx}`}>
                  <td>{order.id}</td>
                  <td>{order.userName}</td>
                  <td>{order.date}</td>
                  <td>{item.name?.toLowerCase()}</td>
                  <td>{item.qty}</td>
                  <td>₹{item.price * item.qty}</td>
                  <td>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "6px"
                      }}
                    />
                  </td>
                  <td>{formatStatus(order.status)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrdersTab;
