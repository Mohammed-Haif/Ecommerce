import React, { createContext, useState, useEffect } from "react";

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const baseURL = "http://localhost:5000";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  // --- Initial Fetch ---
  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchUsersAndOrders();
  }, []);

  // --- Products ---
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${baseURL}/products`);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  const addProduct = async (product) => {
    try {
      const res = await fetch(`${baseURL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      const data = await res.json();
      setProducts(prev => [data,...prev]);
    } catch (error) {
      console.error("Failed to add product:", error);
    }
  };

  const updateProduct = async (product) => {
    try {
      const res = await fetch(`${baseURL}/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      const data = await res.json();
      setProducts(prev => prev.map(p => p.id === data.id ? data : p));
    } catch (error) {
      console.error("Failed to update product:", error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await fetch(`${baseURL}/products/${id}`, { method: "DELETE" });
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  // --- Categories ---
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${baseURL}/categories`);
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };
  

  // --- Users & Orders ---
const fetchUsersAndOrders = async () => {
  try {
    const res = await fetch(`${baseURL}/users`);
    const data = await res.json();

    setUsers(data);

    // Fix missing orders array | ensure safe mapping
    const allOrders = data.flatMap(user =>
      (user.orders ?? []).map(order => ({
        ...order,
        userId: user.id,
        userName: user.name,
        total: order.total ?? order.items?.reduce((sum, i) => sum + i.price * i.qty, 0) 
      }))
    );

    setOrders(allOrders);
  } catch (error) {
    console.error("Failed to fetch users/orders:", error);
  }
};
   //---block---
  const blockUser = async (id) => {
    try {
      const user = users.find(u => u.id === id);
      if (!user) return;

      const updatedUser = { ...user, blocked: true };
      await fetch(`${baseURL}/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });

      setUsers(prev => prev.map(u => u.id === id ? updatedUser : u));
    } catch (error) {
      console.error("Failed to block user:", error);
    }
  };
     //--- Unblock---
  const unblockUser = async (id) => {
    try {
      const user = users.find(u => u.id === id);
      if (!user) return;

      const updatedUser = { ...user, blocked: false };
      await fetch(`${baseURL}/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });

      setUsers(prev => prev.map(u => u.id === id ? updatedUser : u));
    } catch (error) {
      console.error("Failed to unblock user:", error);
    }
  };

  // --- Update Order Status ---
  const updateOrderStatus = async (userId, orderId, status) => {
    try {
      const user = users.find(u => u.id === userId);
      if (!user) return;

      const updatedUser = {
        ...user,
        orders: user.orders.map(o =>
          o.id === orderId ? {  status,...o } : o
        ),
      };

      await fetch(`${baseURL}/users/${userId}`, {
        method: "PUT", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser),
      });

      // Update local state
      setUsers(prevUsers =>
        prevUsers.map(u => u.id === userId ? updatedUser : u)
      );

      setOrders(updatedUser.orders.map(o => ({
        ...o,
        userId: userId,
        userName: user.name
      })));
    } catch (error) {
      console.error("Failed to update order:", error);
    }
  };

  return (
    <AdminContext.Provider
      value={{
        products,
        categories,
        users,
        orders,
        addProduct,
        updateProduct,
        deleteProduct,
        blockUser,
        unblockUser,
        fetchProducts,
        fetchCategories,
        fetchUsersAndOrders,
        updateOrderStatus,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};
