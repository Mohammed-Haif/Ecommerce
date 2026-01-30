import React, { useContext, useMemo } from "react";
import { AdminContext } from "../../components/Context/AdminContext";
import CategoryChart from "./CategoryChart";
import "./AdminPanel.css";

const AdminDashboard = () => {
  const { orders, users, products } = useContext(AdminContext);

  // --- Total Sales ---
  const totalSales = useMemo(() => {
    return orders.reduce((sum, o) => sum + (o.total || 0), 0);
  }, [orders]);

  // --- Totals ---
  const totalOrders = orders.length;
  const totalUsers = users.length;
  const totalProducts = products.length;

  return (
    <div className="dashboard-container">
      <h2>Admin Dashboard</h2>

      {/* Summary Cards */}
      <div className="dashboard-cards">
        <div className="card">
          <h3>₹ {totalSales}</h3>
          <p>Total Sales</p>
        </div>

        <div className="card">
          <h3>{totalOrders}</h3>
          <p>Total Orders</p>
        </div>

        <div className="card">
          <h3>{totalUsers}</h3>
          <p>Total Users</p>
        </div>

        <div className="card">
          <h3>{totalProducts}</h3>
          <p>Total Products</p>
        </div>
      </div>

      {/* Category Sales Chart */}
      <CategoryChart />

    
    </div>
  );
};

export default AdminDashboard;
