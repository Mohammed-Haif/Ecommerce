import React from "react";
import "./mobile.css";


const MobileItem = ({ id, name, image, price, }) => {
  return (
    <div className="mobile-item" id="mobile-item">
      <div className="img-containet">
        <img className="mobile-item-image" src={image} alt="" />
      </div>
      <div className="mobile-item-info">
        <div className="mobile-item-name-rating">
          <p className="mobile-item-name-rating-p">{name}</p>
          {/* <img src={assets.star} alt="" /> */}
        </div>
        <p className="mobile-item-price">₹{price}</p>
      </div>
    </div>
  );
};

export default MobileItem;
