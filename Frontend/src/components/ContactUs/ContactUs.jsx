import React, { useEffect } from 'react';
import './ContactUs.css';

const ContactUs = () => {
  // Simple intersection observer to trigger entrance animation when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const contactCard = document.querySelector('.contact-card-animate');
    if (contactCard) observer.observe(contactCard);

    return () => {
      if (contactCard) observer.unobserve(contactCard);
    };
  }, []);

  return (
    <section className="modern-contact-section ">
      <div className="container">
        {/* The main card wrapper with a base animation class */}
        <div className="row align-items-stretch bg-white shadow-lg rounded-4 overflow-hidden contact-card-animate">
          
          {/* Left Side: Image with Overlay */}
          <div className="col-lg-5 p-0 d-none d-lg-block position-relative image-container">
            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80"
              alt="Event Planning Contact"
              className="contact-image w-100 h-100"
            />
            {/* Color overlay to tie in the theme */}
            <div className="image-overlay"></div>
            <div className="image-text">
              <h3 className="fw-bold text-white mb-3">Let's Create Something Amazing.</h3>
              <p className="text-white-50">Reach out today and let's start planning your perfect event.</p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="col-lg-7 p-4 p-md-5 form-container">
            <h2 className="mb-2 fw-bold theme-color">Get in Touch</h2>
            <p className="text-muted mb-5">Fill out the form below and our team will get back to you shortly.</p>
            
            <form onSubmit={(e) => e.preventDefault()} className="modern-form">
              
              <div className="row">
                {/* Full Name - Floating Label */}
                <div className="col-md-6 mb-4 position-relative">
                  <input type="text" className="form-input" id="fullName" placeholder=" " required />
                  <label htmlFor="fullName" className="floating-label">Full Name</label>
                  <span className="input-highlight"></span>
                </div>

                {/* Email - Floating Label */}
                <div className="col-md-6 mb-4 position-relative">
                  <input type="email" className="form-input" id="email" placeholder=" " required />
                  <label htmlFor="email" className="floating-label">Email Address</label>
                  <span className="input-highlight"></span>
                </div>
              </div>

              <div className="row">
                {/* Phone - Floating Label */}
                <div className="col-md-6 mb-4 position-relative">
                  <input type="tel" className="form-input" id="phone" placeholder=" " required />
                  <label htmlFor="phone" className="floating-label">Phone Number</label>
                  <span className="input-highlight"></span>
                </div>

                {/* Event Type Dropdown - Custom Style */}
                <div className="col-md-6 mb-4 position-relative custom-select-wrapper">
                  <select className="form-input custom-select" id="eventType" defaultValue="" required>
                    <option value="" disabled hidden></option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="birthday">Birthday Party</option>
                    <option value="other">Other</option>
                  </select>
                  <label htmlFor="eventType" className="floating-label select-label">Event Type</label>
                  <span className="input-highlight"></span>
                </div>
              </div>

              {/* Message Textarea - Floating Label */}
              <div className="mb-5 position-relative">
                <textarea className="form-input textarea-input" id="message" rows="4" placeholder=" " required></textarea>
                <label htmlFor="message" className="floating-label">Tell us more about your event...</label>
                <span className="input-highlight"></span>
              </div>

              {/* Submit Button */}
              <button type="submit" className="theme-btn w-100 py-3 rounded-pill fw-bold shadow-sm">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactUs;