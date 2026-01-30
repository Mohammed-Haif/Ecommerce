import React, { useState, useContext } from "react";
import "./PaymentMethods.css";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../components/Context/StoreContext";
import { toast } from "react-hot-toast";

const PaymentMethods = () => {
  const [method, setMethod] = useState("");
  const navigate = useNavigate();
  const { placeOrder, loggedInUser, CartItems } = useContext(StoreContext);

  const handlePayment = async () => {
    if (!loggedInUser) {
      toast.error("Please log in before placing an order!");
      navigate("/login");
      return;
    }

    if (CartItems.length === 0) {
      toast.error("Your cart is empty!");
      navigate("/cart");
      return;
    }

    const success = await placeOrder(); //  Store order in db.json and clear cart
    if (success) {
      toast.success("Order placed successfully!");
      navigate("/order-success");
    } else {
      toast.error("Failed to place order. Please try again!");
    }
  };

  return (
    <div className="payment-container">
      <h2>Select Payment Method</h2>

      <div className="payment-options">
        {["card", "upi", "netbanking", "cash"].map((type) => (
          <button
            key={type}
            className={method === type ? "active" : ""}
            onClick={() => setMethod(type)}
          >
            {type === "card"
              ? "Credit / Debit Card"
              : type === "upi"
              ? "UPI"
              : type === "netbanking"
              ? "Net Banking"
              : "Cash on Delivery"}
          </button>
        ))}
      </div>

      <div className="payment-details">
        {method === "card" && (
          <div>
            <h3>Enter Card Details</h3>
            <input type="text" placeholder="Card Number" />
            <input type="text" placeholder="Name on Card" />
            <div className="row">
              <input type="text" placeholder="Expiry (MM/YY)" />
              <input type="text" placeholder="CVV" />
            </div>
            <button onClick={handlePayment}>Pay Now</button>
          </div>
        )}

        {method === "upi" && (
          <div>
            <h3>Enter UPI ID</h3>
            <input type="text" placeholder="yourname@bank" />
            <button onClick={handlePayment}>Pay UPI</button>
          </div>
        )}

        {method === "netbanking" && (
          <div>
            <h3>Select Your Bank</h3>
            <select>
              <option>Select</option>
              <option>HDFC Bank</option>
              <option>SBI</option>
              <option>ICICI</option>
              <option>Axis Bank</option>
            </select>
            <button onClick={handlePayment}>Pay Now</button>
          </div>
        )}

        {method === "cash" && (
          <div>
            <p>You will pay when your order arrives.</p>
            <button onClick={handlePayment}>Confirm Order</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentMethods;
