import './App.css';
import React, { useState } from 'react';
import Menu from './components/MenuList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Header from './components/Headers';

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  return (
    <div className="app-container">
      <Header/>
      <h1>Good Food Canteen</h1>
      <Menu addToCart={addToCart} />
      <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
      <Checkout cartItems={cartItems} />
    </div>
  );
}

export default App;
