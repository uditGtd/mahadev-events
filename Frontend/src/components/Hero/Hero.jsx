import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  // 4 background images ka array (apne actual images ke URL yahan dalein)
  const bgImages = [
    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop', // Red Mandap
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2070&auto=format&fit=crop', // Wedding Decor 2
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop', // Wedding Decor 3
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop'  // Wedding Decor 4
  ];

  // Current active slide track karne ke liye state
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play logic (Har 5 second me image change)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bgImages.length);
    }, 5000); // 5000ms = 5 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, [bgImages.length]);

  // Arrow click handlers (Manual navigation)
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % bgImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? bgImages.length - 1 : prev - 1));

  return (
    <div className="hero-wedding-wrapper">
      
      {/* Background Images Mapping */}
      <div className="bg-slider-container">
        {bgImages.map((imgUrl, index) => (
          <div
            key={index}
            className={`bg-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${imgUrl})` }}
          ></div>
        ))}
      </div>

      {/* Dark Overlay over sliding images */}
      <div className="hero-overlay"></div>
      
      {/* Left Arrow Icon */}
      <div className="carousel-arrow arrow-left" onClick={prevSlide}>
        &#10094;
      </div>

      <div className="container-fluid hero-content-container">
        {/* Glass Box Container */}
        <div className="glass-box-outer">
          <div className="glass-box-inner">
            
            {/* Wedding Rings Icon */}
            <div className="mb-3">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="11" r="5"></circle>
                <circle cx="15" cy="11" r="5"></circle>
                <path d="M7 6l2-2 2 2"></path>
                <path d="M13 6l2-2 2 2"></path>
              </svg>
            </div>
            
            <h1 className="hero-title">NEED A<br />PLANNER?</h1>
            
            <p className="hero-subtitle">
              Good, we are here<br />
              to <strong>PLAN FOR</strong> you <span className="smile-icon">:)</span>
            </p>
            
            <button className="btn btn-enquiry">ENQUIRY</button>

          </div>
        </div>
      </div>

      {/* Right Arrow Icon */}
      <div className="carousel-arrow arrow-right" onClick={nextSlide}>
        &#10095;
      </div>
    </div>
  );
};

export default Hero;