import { createContext, useEffect, useState } from "react";

export const StoreContext = createContext();

const StoreContextProvider = ({ children }) => {
  const [CartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch("http://localhost:5000/products"),
          fetch("http://localhost:5000/categories"),
        ]);

        if (!prodRes.ok || !catRes.ok) throw new Error("Failed to fetch data");

        setProducts(await prodRes.json());
        setCategories(await catRes.json());
      } catch (err) {
        console.error("Error fetching products or categories:", err);
      }
    };

    fetchData();
  }, []);

  // Restore user session & cart from JSON server
  useEffect(() => {
    const restoreUser = async () => {
      const savedUser = localStorage.getItem("loggedInUser");
      if (!savedUser) return;

      try {
        const parsedUser = JSON.parse(savedUser);
        const res = await fetch(`http://localhost:5000/users/${parsedUser.id}`);
        if (!res.ok) throw new Error("Failed to fetch user");

        const data = await res.json();
        setLoggedInUser(data);
        setCartItems(data.cart || []);
      } catch (err) {
        console.error("Error restoring user session:", err);
        setLoggedInUser(null);
        setCartItems([]);
        localStorage.removeItem("loggedInUser");
      }
    };

    restoreUser();
  }, []);

  // ------------------- SIGNUP -------------------
 const signup = async (name, email, password) => {
  try {
    // Check if email already exists
    const res = await fetch(`http://localhost:5000/users?email=${encodeURIComponent(email)}`);
    const existing = await res.json();
    if (existing.length > 0)
      return { success: false, message: "Email already exists!" };

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
      password,
      cart: [],
      orders: [],
      role: "user",     
      blocked: false     
    };

    const createRes = await fetch("http://localhost:5000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    if (!createRes.ok) throw new Error("Signup failed");

    const createdUser = await createRes.json();
    setLoggedInUser(createdUser);
    setCartItems([]);
    localStorage.setItem("loggedInUser", JSON.stringify(createdUser));

    return { success: true };
  } catch (error) {
    console.error("Signup error:", error);
    return { success: false, message: "Server error during signup" };
  }
};

  // ------------------- LOGIN -------------------
 const login = async (email, password) => {
  try {
    const res = await fetch(`http://localhost:5000/users`);
    const users = await res.json();

    const user = users.find( u => u.email.trim().toLowerCase() === email.trim().toLowerCase());

    if (!user) return null; 
    if (user.password !== password) return null;
    if (user.blocked) return "blocked"; 

    setLoggedInUser(user);
    setCartItems(user.cart || []);
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    return user; 
  } catch (err) {
    console.error("Login error:", err);
    return null;
  }
};
  // ------------------- LOGOUT -------------------
  const logout = () => {
    setLoggedInUser(null);
    setCartItems([]);
    localStorage.removeItem("loggedInUser");
  };

  // ------------------- CART -------------------
  const updateCartOnServer = async (cart) => {
    if (!loggedInUser?.id) return;
    try {
      const res = await fetch(`http://localhost:5000/users/${loggedInUser.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart }),
      });
      const updatedUser = await res.json();
      setLoggedInUser(updatedUser);
      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    } catch (err) {
      console.error("Error updating cart:", err);
    }
  };

  const addCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      const updated = existing
        ? prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p))
        : [...prev, { ...product, qty: 1 }];

      updateCartOnServer(updated);
      return updated;
    });
  };

  const removeCart = (productId) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === productId);
      if (!existing) return prev;

      const updated =
        existing.qty > 1
          ? prev.map((p) => (p.id === productId ? { ...p, qty: p.qty - 1 } : p))
          : prev.filter((p) => p.id !== productId);

      updateCartOnServer(updated);
      return updated;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    updateCartOnServer([]);
  };

  const getTotalAmount = () => CartItems.reduce((total, item) => total + item.price * item.qty, 0);

  // ------------------- PLACE ORDER -------------------
  const placeOrder = async () => {
    if (!loggedInUser || CartItems.length === 0) return false;

    const newOrder = {
      id: Date.now(),
      userId: loggedInUser.id,
      date: new Date().toLocaleString(),
      items: CartItems,
      total: getTotalAmount(),
      status: "Delivered",
    };

    try {
      // Save to global orders
      await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrder),
      });

      // Update user orders and clear cart
      const updatedOrders = [...(loggedInUser.orders || []), newOrder];
      const res = await fetch(`http://localhost:5000/users/${loggedInUser.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart: [], orders: updatedOrders }),
      });

      const updatedUser = await res.json();
      setLoggedInUser(updatedUser);
      setCartItems([]);
      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
      return true;
    } catch (err) {
      console.error("Error placing order:", err);
      return false;
    }
  };

  return (
    <StoreContext.Provider
      value={{
        CartItems,
        products,
        categories,
        loggedInUser,
        signup,
        login,
        logout,
        addCart,
        removeCart,
        clearCart,
        getTotalAmount,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
