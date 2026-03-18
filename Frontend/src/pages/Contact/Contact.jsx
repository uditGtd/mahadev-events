import React, { useState } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { FaHeart, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', phone: '', eventType: '', message: '' });
  };

  const contactInfo = [
    { icon: <FaMapMarkerAlt />, title: 'Our Office', detail: '123 Event Street, City Center, India' },
    { icon: <FaPhoneAlt />, title: 'Phone', detail: '+91 98765 43210' },
    { icon: <FaEnvelope />, title: 'Email', detail: 'hello@mahakalevents.com' },
    { icon: <FaClock />, title: 'Working Hours', detail: 'Mon - Sat: 10:00 AM - 7:00 PM' },
  ];

  return (
    <>
      <PageBanner
        title="Contact Us"
        breadcrumb={[{ label: 'Contact Us' }]}
      />

      <section className="contact-page-section">
        <div className="container">
          <div className="text-center">
            <h2 className="contact-page-title">
              GET IN <span>TOUCH</span>
            </h2>
            <div className="separator">
              <span className="line"></span>
              <span className="hearts" style={{ position: 'relative', width: '24px', height: '16px', margin: '0 5px' }}>
                <FaHeart style={{ color: '#111111', fontSize: '14px', position: 'absolute', left: '0', top: '1px' }} />
                <FaHeart style={{ color: '#ed2553', fontSize: '14px', position: 'absolute', right: '0', zIndex: 1 }} />
              </span>
              <span className="line"></span>
            </div>
          </div>

          

          {/* Form + Map */}
          <div className="row g-4 mt-3">
            <div className="col-lg-6">
              <div className="contact-page-map">
                <iframe
                  title="Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.9503!2d-73.9857!3d40.7484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zMCcwMC4wIk4gNzPCsDU5JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, borderRadius: '14px' }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
            <div className="col-lg-6">
              <form className="contact-page-form" onSubmit={handleSubmit}>
                <h5 className="contact-page-form-heading">Send Us a <span>Message</span></h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input type="text" name="name" className="contact-page-input" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6">
                    <input type="email" name="email" className="contact-page-input" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6">
                    <input type="tel" name="phone" className="contact-page-input" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
                  </div>
                  <div className="col-md-6">
                    <select name="eventType" className="contact-page-input" value={formData.eventType} onChange={handleChange} required>
                      <option value="">Select Event Type</option>
                      <option value="wedding">Wedding</option>
                      <option value="birthday">Birthday Party</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="social">Social Gathering</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <textarea name="message" className="contact-page-input contact-page-textarea" placeholder="Tell us about your event..." rows="5" value={formData.message} onChange={handleChange} required></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="contact-page-submit-btn">Send Message</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          {/* Contact Info Cards */}
          <div className="row g-4 mt-4 mb-5">
            {contactInfo.map((info, i) => (
              <div className="col-6 col-lg-3" key={i}>
                <div className="contact-page-info-card">
                  <div className="contact-page-info-icon">{info.icon}</div>
                  <h6 className="contact-page-info-title">{info.title}</h6>
                  <span className="contact-page-info-detail">{info.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
