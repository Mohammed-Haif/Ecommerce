import React, { useState } from 'react';
import './Home.css'
import Header from '../../components/Header/Header';
import Prodect from '../../components/Products/Prodect';
import MobileDisplay from '../../components/MobileDisplay/MobileDisplay';

const Home = () => {
  const [category, setCategory] = useState('All');
  
  return (
    <div>
      <Header />
      <Prodect category={category} setCategory={setCategory} />
      <MobileDisplay category={category} />
    </div>
  );
};

export default Home;
