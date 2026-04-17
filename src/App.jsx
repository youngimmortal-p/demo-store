import React, { useState } from 'react';
import './App.css';

import vintage1 from './assets/vintage1.jpg';
import vintage2 from './assets/vintage2.jpg';
import vintage3 from './assets/Vintage3.jpg';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const products = [
    { id: 1, name: "Premium Vintage Denim", price: "25,000", status: "Available", img: vintage1 },
    { id: 2, name: "Elevated Streetwear Tee", price: "12,500", status: "Sold Out", img: vintage2 },
    { id: 3, name: "Boxy Fit Hoodie", price: "30,000", status: "Available", img: vintage3 },
  ];

  return (
    <div className="app-container">
      {/* --- NAVIGATION --- */}
      <nav className="navbar">
        <div className="nav-logo">TOP NAIJA VINTAGE</div>
        
        {/* Hamburger Icon */}
        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        {/* Desktop & Mobile Menu */}
        <ul className={`nav-links ${isMenuOpen ? 'show' : ''}`}>
          <li><a href="#home" onClick={toggleMenu}>Home</a></li>
          <li><a href="#shop" onClick={toggleMenu}>Shop Drop</a></li>
          <li><a href="#about" onClick={toggleMenu}>About</a></li>
          <li><button className="nav-btn">Track Order</button></li>
        </ul>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="hero">
        <div class="hero-overlay"></div>
        <div className="hero-content">
          <span className="badge">New Drop Live</span>
          <h1>Elevated Vintage for the Modern Soul</h1>
          <p>Stop waiting for DMs. Shop 24/7 with instant delivery nationwide.</p>
          <a href="#shop" className="cta-button">Browse Collection</a>
        </div>
      </header>

      {/* --- PRODUCT GRID --- */}
      <section id="shop" className="product-section">
        <div className="section-header">
          <h2>Latest Arrivals</h2>
          <div className="line"></div>
        </div>

        <div className="product-grid">
          {products.map((item) => (
            <div key={item.id} className="product-card">
              <div className="image-container">
                {item.status === "Sold Out" && <div className="sold-out-overlay">SOLD OUT</div>}
                <img src={item.img} alt={item.name} />
              </div>
              <div className="product-info">
                <h3>{item.name}</h3>
                <p className="price">₦{item.price}</p>
                <button className={`buy-btn ${item.status === "Sold Out" ? 'disabled' : ''}`}>
                  {item.status === "Sold Out" ? "Out of Stock" : "Instant Buy"}
                  
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="footer">
        <p>&copy; 2026 TOP NAIJA VINTAGE Clothing. Built for Speed.</p>
      </footer>
    </div>
  );
};

export default App;