import React from 'react';
import './Prodect.css';
import { StoreContext } from '../Context/StoreContext';
import { useContext } from 'react';

const Prodect = ({ category, setCategory }) => {
  const { categories } = useContext(StoreContext)
  return (
    <div className="prodecct-menu" id="prodecct-menu">
      <h1>Select your brand</h1>
      <div className="prodect-menu-list">
        {categories.map((item, index) => (
          <div key={index}
            onClick={() => setCategory(item.name)}className={`prodect-menu-list-item ${category===item.name?'active-category':''}`} >
            <img src={item.image}className="prodect-image" />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
      <button
        className={`all-button ${category==='All'?'active-category':''}`}onClick={()=>setCategory('All')}>
        All
      </button>
      <hr />
    </div>
  );
};

export default Prodect;
