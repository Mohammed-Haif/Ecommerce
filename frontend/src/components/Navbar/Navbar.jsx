import React, { useContext, useState } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom';
import { StoreContext } from '../Context/StoreContext';
import { toast } from 'react-hot-toast';
import Login from '../LoginPopup/LoginPopup';
import Signup from '../Signup/SignUp';


const Navbar = () => {
  const [activeTab, setActiveTab] = useState('Home');
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const { CartItems, loggedInUser, setLoggedInUser, logout } = useContext(StoreContext);

  // ✅ Get cart item count (for array of products with qty)
  const getCartItemCount = () => {
    return CartItems.reduce((total, item) => total + item.qty, 0);
  };

  // ✅ Handle logout
  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  // ✅ Handle login/signup success
  const handleAuthSuccess = (userData) => {
    setLoggedInUser(userData);
    localStorage.setItem('loggedInUser', JSON.stringify(userData));
    setShowLogin(false);
    setShowSignup(false);
    toast.success(`Welcome, ${userData.name}!`);
  };

  return (
    <>
      <div className="navbar">
        <Link to={'./'}>
          <img src={assets.company} alt="company" className="company-name" />
        </Link>

        <ul className="navbar-menu">
          <a
            href="#Header"
            onClick={() => setActiveTab('Home')}
            className={activeTab === 'Home' ? 'active' : ''}
          >
            Home
          </a>
          <a
            href="#prodecct-menu"
            onClick={() => setActiveTab('Categories')}
            className={activeTab === 'Categories' ? 'active' : ''}
          >
            Categories
          </a>
          <a
            href="#mobile-display"
            onClick={() => setActiveTab('Products')}
            className={activeTab === 'Products' ? 'active' : ''}
          >
            Products
          </a>
          <a
            href="#footer"
            onClick={() => setActiveTab('Contact')}
            className={activeTab === 'Contact' ? 'active' : ''}
          >
            Contact
          </a>
        </ul>

        <div className="navbar-right">
          <div className="navbar-cart-icon">
           <Link to='order-success'> <img src={assets.order} alt="" /> </Link>
            <Link to="./cart">
              <img src={assets.cart} alt="basket" />
            </Link>
            {getCartItemCount() > 0 && (
              <div className="cart-count">{getCartItemCount()}</div>
            )}
          </div>

          {!loggedInUser ? (
            <>
              <button className="navbar-button" onClick={() => setShowLogin(true)}>
                Sign In
              </button>
              <button className="navbar-button" onClick={() => setShowSignup(true)}>
                Sign Up
              </button>
            </>
          ) : (
            <>
            {loggedInUser && loggedInUser.role === "admin" && (
              <Link to="/admin" className="navbar-button"> Admin Panel</Link>)}

              <p className="welcome-text">Welcome, {loggedInUser.name}!</p>
              <button className="navbar-button logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {showLogin && (
        <Login onLoginSuccess={handleAuthSuccess} setShowLogin={setShowLogin} />
      )}
      {showSignup && (
        <Signup onSignupSuccess={handleAuthSuccess} setShowSignup={setShowSignup} />
      )}
    </>
  );
};

export default Navbar;
