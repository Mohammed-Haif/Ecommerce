import React, { useContext, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { AdminContext } from "../../components/Context/AdminContext";

const CategoryChart = () => {
  const { orders } = useContext(AdminContext);

  const categoryData = useMemo(() => {
    const map = {};

    orders.forEach(order => {
      order.items?.forEach(item => {
        const cat = item.category || "Unknown";
        const amount = item.price * item.qty;

        map[cat] = (map[cat] || 0) + amount;
      });
    });

    return Object.keys(map).map(cat => ({
      category: cat,
      total: map[cat],
    }));
  }, [orders]);

  return (
    <div className="chart-container">
      <h3>Category Sales Chart</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={categoryData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryChart;
