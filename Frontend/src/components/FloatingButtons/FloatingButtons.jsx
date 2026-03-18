import React, { useState, useEffect } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaChevronUp } from 'react-icons/fa';
import './FloatingButtons.css';

const FloatingButtons = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`floating-buttons ${visible ? 'show' : ''}`}>
      {/* Call Button - Left */}
      <a
        href="tel:+919876543210"
        className="floating-btn floating-btn-call"
        aria-label="Call Us"
      >
        <span className="floating-btn-pulse"></span>
        <FaPhoneAlt className="floating-btn-icon" />
        <span className="floating-btn-tooltip floating-btn-tooltip--right">Call Us</span>
      </a>

      {/* Right side stack */}
      <div className="floating-right-stack">
        
        {/* Go to Top Button */}
        <button
          className="floating-btn floating-btn-top"
          onClick={scrollToTop}
          aria-label="Go to top"
        >
          <FaChevronUp className="floating-btn-icon" />
          <span className="floating-btn-tooltip floating-btn-tooltip--left">Go to Top</span>
        </button>
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-btn floating-btn-whatsapp"
          aria-label="Chat on WhatsApp"
        >
          <span className="floating-btn-pulse"></span>
          <FaWhatsapp className="floating-btn-icon" />
          <span className="floating-btn-tooltip floating-btn-tooltip--left">WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

export default FloatingButtons;
