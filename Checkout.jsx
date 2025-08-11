import React from 'react';

function Checkout({ cartItems }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Checkout</h2>
      {cartItems.length === 0 ? (
        <p>No items to checkout.</p>
      ) : (
        <div>
          <p>Total: ${total.toFixed(2)}</p>
          <button onClick={() => alert('Order placed!')}>Place Order</button>
        </div>
      )}
    </div>
  );
}

export default Checkout;
