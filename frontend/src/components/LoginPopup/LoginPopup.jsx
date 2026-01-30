import React, { useState, useContext } from "react";
import "./LoginPopup.css";
import { toast } from "react-hot-toast";
import { StoreContext } from "../Context/StoreContext";
import { useNavigate } from "react-router-dom";

const Login = ({ setShowLogin, onLoginSuccess }) => {
  const { login } = useContext(StoreContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = await login(email, password);

      if (user === "blocked") {
        toast.error("Your account is blocked!");
      } else if (user) {
        toast.success("Logged in successfully!");
        setShowLogin(false); 
        navigate("/");        

        //  based on role
        if (user.role === "admin") navigate("/admin");
        else navigate("/");
      } else {
        toast.error("Invalid email or password!");
      }
    } catch (err) {
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-popup">
      <form className="auth-popup-container" onSubmit={handleLogin}>
        <div className="auth-title">
          <h2>Login</h2>
          <span onClick={() => setShowLogin(false)}>X</span>
        </div>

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
          {loading ? "Logging in..." : "Login"}
        </button>

        <p>
          Don't have an account?{" "}
          <span onClick={() => setShowLogin(false)}>Sign Up here</span>
        </p>
      </form>
    </div>
  );
};

export default Login;
