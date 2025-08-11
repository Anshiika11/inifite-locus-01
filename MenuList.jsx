import React from 'react';

const menuItems = [
  { name: 'Pizza', price: 10 },
  { name: 'Burger', price: 8 },
  { name: 'Pasta', price: 12 }
];

function Menu({ addToCart }) {
  return (
    <div>
      <h2>Menu</h2>
      <ul>
        {menuItems.map((item, index) => (
          <li key={index}>
            {item.name} - ${item.price}
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Menu;
