import React, { useState, useContext } from "react";
import "./Signup.css";
import { toast } from "react-hot-toast";
import { StoreContext } from "../Context/StoreContext";

const Signup = ({ setShowSignup, onSignupSuccess }) => {
  const { signup } = useContext(StoreContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { success, message } = await signup(name, email, password);
      if (success) {
        toast.success("Account created successfully!");
        setShowLogin(false); 
        navigate; ("/")       
      } else {
        toast.error(message || "Signup failed");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-popup">
      <form className="auth-popup-container" onSubmit={handleSignup}>
        <div className="auth-title">
          <h2>Sign Up</h2>
          <span onClick={() => setShowSignup(false)}>X</span>
        </div>

        <input
          type="text"
          placeholder="Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>
    </div>
  );
};

export default Signup;
