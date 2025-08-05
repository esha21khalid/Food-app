import React, { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">FOOD APP</div>

      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <div className={`nav-links ${menuOpen ? 'show' : ''}`}>
        <div className="list">Home</div>
        <div className="list">Menu</div>
        <div className="list">Contact</div>
         <div className="list">About</div>
      </div>
    </nav>
  );
};

export default Navbar;

