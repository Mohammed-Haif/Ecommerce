import React, { useState } from "react";
import Dashboard from "./Dashboard";
import ProductsTab from "./ProductsTab";
import UsersTab from "./UsersTab";
import OrdersTab from "./OrdersTab";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="admin-panel">
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <li onClick={() => setActiveTab("dashboard")}>Dashboard</li>
          <li onClick={() => setActiveTab("products")}>Products</li>
          <li onClick={() => setActiveTab("users")}>Users</li>
          <li onClick={() => setActiveTab("orders")}>Orders</li>
        </ul>
      </aside>

      <div className="admin-content">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "products" && <ProductsTab />}
        {activeTab === "users" && <UsersTab />}
        {activeTab === "orders" && <OrdersTab />}
      </div>
    </div>
  );
};

export default AdminPanel;
