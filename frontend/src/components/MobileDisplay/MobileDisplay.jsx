import React, { useContext, useState } from 'react';
import { StoreContext } from '../Context/StoreContext';
import './MobileDisplay.css';
import MobileItem from '../MobileItem/MobileItem';
import { Link } from 'react-router-dom';

  const MobileDisplay = ({ category }) => {
  const { products } = useContext(StoreContext);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMobiles = products.filter((item) =>(
    category === 'All' || item.category === category) && item.name.toLowerCase().includes(searchTerm.toLowerCase())
);

 return (
    <div className="mobile-display" id="mobile-display">
      <h2>Choose Best Brand</h2>
      <input type="text"placeholder="Search"
    value={searchTerm}onChange={(e) => setSearchTerm(e.target.value)}/>
    <div className="mobile-display-list">
       {filteredMobiles.length > 0 ? (filteredMobiles.map((item, index) => (
        <Link to={`/Detailes/${item.id}`}><MobileItem key={index} id={item.id}name={item.name}price={item.price}image={item.image}/></Link> )))
          :(<p>No items found</p>)}
      </div>
    </div>
  );
};

export default MobileDisplay;
