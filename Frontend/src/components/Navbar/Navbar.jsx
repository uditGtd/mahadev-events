import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="wedding-navbar">
      <div className="container-fluid px-lg-5">
        <div className="row align-items-center">

          {/* Left Side Links (Hidden on small screens) */}
          <div className="col-5 d-none d-lg-flex justify-content-end align-items-center">
            <Link to="/" className="nav-link-custom">Home</Link>
            <Link to="/about" className="nav-link-custom">About Us</Link>
            <Link to="/services" className="nav-link-custom">Services</Link>
            <Link to="/gallery" className="nav-link-custom">Gallery</Link>
          </div>

          {/* Center Brand / Logo */}
          <div className="col-6 col-lg-2 d-flex flex-column align-items-center justify-content-center brand-center">
            <Link to="/" style={{ textDecoration: 'none' }}>
              <svg width="60" height="45" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 0L90 80H10L50 0Z" stroke="#d4af37" strokeWidth="2" opacity="0.8"/>
                <text x="50" y="55" fontSize="35" textAnchor="middle" fill="#d4af37" fontFamily="serif">ME</text>
              </svg>
              <p className="brand-text">Mahadev Events</p>
            </Link>
          </div>

          {/* Right Side Links (Hidden on small screens) */}
          <div className="col-5 d-none d-lg-flex justify-content-start align-items-center">
            <Link to="/testimonials" className="nav-link-custom">Testimonials</Link>
            <Link to="/faqs" className="nav-link-custom">Faq's</Link>
            <Link to="/news" className="nav-link-custom">News</Link>
            <Link to="/contact" className="nav-link-custom">Contact Us</Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="col-6 d-flex d-lg-none justify-content-end">
            <button
              className={`hamburger-btn ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <Link to="/" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/about" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>About Us</Link>
        <Link to="/services" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Services</Link>
        <Link to="/gallery" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Gallery</Link>
        <Link to="/testimonials" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Testimonials</Link>
        <Link to="/faqs" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Faq's</Link>
        <Link to="/news" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Blog</Link>
        <Link to="/contact" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Contact Us</Link>
      </div>
    </div>
  );
};
