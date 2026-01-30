import React, { useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { StoreContext } from '../Context/StoreContext';
import './Detailes.css';
import { toast } from 'react-hot-toast';

const Detailes = () => {
  const { id } = useParams();
  const { products, addCart } = useContext(StoreContext);
  const navigate = useNavigate();

  // FIXED HERE: Compare as string
  const product = products.find((item) => String(item.id) === id);

  if (!product) {
    return <h2>Item not found</h2>;
  }

  const handleBuyNow = () => {
    addCart(product);
    toast.success('Product added to cart!');
    navigate('/cart');
  };

  return (
    <div className="details-container">
      <div className="left-details">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="right-details">
        <h1>{product.name}</h1>
        <p className="price">Price: ₹{product.price}</p>
        <p className="category">Category: {product.category}</p>
        <p className="spec">Specification: {product.spec}</p>

        <button
          className="add-to-cart-btn"
          onClick={() => {
            addCart(product);
            toast.success('Added to cart!');
          }}
        >
          Add to Cart
        </button>

        <button className="remove-to-cart-btn" onClick={handleBuyNow}>
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Detailes;
