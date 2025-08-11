import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="app-header">
      <div className="logo">🍽️ MyCanteen</div>
      <div className="login-buttons">
        <button onClick={() => alert('Admin login clicked')}>Login as Admin</button>
        <button onClick={() => alert('Administrator login clicked')}>Login as User</button>
      </div>
    </header>
  );
}

export default Header;
