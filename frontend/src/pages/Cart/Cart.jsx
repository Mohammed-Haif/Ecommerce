import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../components/Context/StoreContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { CartItems, addCart, removeCart, getTotalAmount, clearCart, loggedInUser } = useContext(StoreContext);
  const navigate = useNavigate();

  const subtotal = getTotalAmount();
  const tax = subtotal * 0.02;
  const total = subtotal + tax;

  const handleProceed = () => {
    if (CartItems.length === 0) {
      alert("Your cart is empty! Add items before placing the order.");
      return;
    }
    navigate('/order');
  };

  
  if (!loggedInUser) {
    return (
      <div className="empty-cart-new">
        <div className="empty-cart-icon">🛒</div>
        <h3>Please login to view your cart</h3>
        <p>You need to be logged in to see your cart items.</p>
      </div>
    );
  }

  return (
    <div className="cart">
      {CartItems.length === 0 ? (
        <div className="empty-cart-new">
          <div className="empty-cart-icon">🛒</div>
          <h3>Oops! Your cart is feeling lonely</h3>
          <p>Looks like you haven't added any products yet. Start shopping to fill it up!</p>
          <button className="shop-now-btn" onClick={() => navigate('/')}>
            Shop Now
          </button>
        </div>
      ) : (
        <>
          <div className="cart-item">
            <div className="cart-item-title">
              <p>Image</p>
              <p>Title</p>
              <p>Price</p>
              <p>Quantity</p>
              <p>Total</p>
              <p>Action</p>
            </div>

            <hr />

            {CartItems.map((item) => (
              <div key={item.id}>
                <div className="cart-items-title cart-item-item">
                  <img src={item.image} alt={item.name} />
                  <p>{item.name}</p>
                  <p>₹{item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() => removeCart(item.id)} className="qty-btn">−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => addCart(item)} className="qty-btn">+</button>
                  </div>

                  <p>₹{item.price * item.qty}</p>

                  <button onClick={() => removeCart(item.id)} className="remove-btn">
                    Remove
                  </button>
                </div>
                <hr />
              </div>
            ))}
          </div>

          <div className="cart-bottom">
            <div className="cart-total">
              <h2>Cart Total</h2>

              <div className="cart-total-details">
                <p>Subtotal</p>
                <p>₹{subtotal.toFixed(2)}</p>
              </div>

              <div className="cart-total-details">
                <p>Tax (2%)</p>
                <p>₹{tax.toFixed(2)}</p>
              </div>

              <hr />

              <div className="cart-total-details">
                <b>Total</b>
                <h1>₹{total.toFixed(2)}</h1>
              </div>

              <button className="checkout-btn" onClick={handleProceed}>
                PROCEED TO CHECKOUT
              </button>

              <button className="clear-cart-btn" onClick={clearCart}>
                CLEAR CART
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
