import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="container footer-content">
        <div className="row g-lg-5 g-4">

          {/* Column 1: Brand & Map */}
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <Link to="/" className="footer-brand">
              Mahadev <span>Events</span>
            </Link>
            <div className="footer-map mt-2">
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.061141703648!2d77.3705574150824!3d28.627926182419543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5456ef36d9f%3A0x3b7191b128613608!2sSector%2063%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1689252033671!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>

          {/* Column 2: Top Services */}
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h5 className="footer-heading">Top Services</h5>
            <ul className="footer-links">
              <li><Link to="/services/design-decor">Design & Decor</Link></li>
              <li><Link to="/services/entertainment">Entertainment</Link></li>
              <li><Link to="/services/destination-weddings">Destination Weddings</Link></li>
              <li><Link to="/services/vendor-management">Vendor Management</Link></li>
              <li><Link to="/services/budget-management">Budget Management</Link></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/news">News</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="col-lg-4 col-md-6">
            <h5 className="footer-heading">Get in Touch</h5>
            <ul className="footer-contact-list">
              <li>
                <FaMapMarkerAlt className="footer-contact-icon" />
                <span>Sector 63, Noida, Uttar Pradesh, India</span>
              </li>
              <li>
                <FaPhoneAlt className="footer-contact-icon" />
                <span>+91 98765 43210</span>
              </li>
              <li>
                <FaEnvelope className="footer-contact-icon" />
                <span>hello@mahadevents.com</span>
              </li>
            </ul>
            <Link to="/contact" className="footer-quote-btn">Get Free Quote</Link>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom d-flex flex-column flex-lg-row justify-content-between align-items-center gap-3">

          <div className="copyright-text text-center text-lg-start">
            &copy; {new Date().getFullYear()} Mahadev Events. All rights reserved.
          </div>

          <div className="bottom-social-icons d-flex justify-content-center">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Twitter"><FaXTwitter /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
          </div>

          <div className="bottom-links text-center text-lg-end">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-conditions">Terms & Conditions</Link>
          </div>

        </div>
      </div>
    </footer>
  );
};
