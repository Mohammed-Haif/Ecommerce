// src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import PaymentMethods from "./pages/PaymentMethods/PaymentMethods";
import OrderSuccess from "./components/OrderSuccess/OrderSuccess";
import Detailes from "./components/Details/Detailes";
import LoginPopup from "./components/LoginPopup/LoginPopup";
import AdminPanel from "./pages/AdminPanel/AdminPanel";
import AdminRoute from "./components/Context/AdminRoute";


const App = () => {
  return (
    <>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/detailes/:id" element={<Detailes />} />
          <Route path="/login" element={<LoginPopup />} />
          <Route path="/paymentmethods" element={<PaymentMethods />} />
          <Route path="/order-success" element={<OrderSuccess />} />
            <Route
          path="/admin"element={
            <AdminRoute>
              <AdminPanel />
            </AdminRoute>}/>
        </Routes>
      </div>
      <Footer />
       
    </>
  );
};

export default App;
