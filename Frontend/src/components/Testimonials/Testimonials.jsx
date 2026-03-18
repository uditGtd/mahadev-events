import React from 'react';
import { FaStar, FaQuoteLeft, FaHeart } from 'react-icons/fa';
import './Testimonials.css';

const testimonialsData = [
  {
    name: 'Priya Sharma',
    role: 'Bride',
    text: 'Mahakal Events made our wedding day absolutely perfect. Every detail was handled with such care and professionalism. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Rahul Verma',
    role: 'Corporate Client',
    text: 'We hired them for our annual conference and the execution was flawless. The team was responsive, creative, and delivered beyond expectations.',
    rating: 5,
  },
  {
    name: 'Anita Patel',
    role: 'Birthday Celebration',
    text: 'My daughter\'s birthday party was a dream come true! The decor, entertainment, and coordination were top-notch. Thank you Mahakal Events!',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Groom',
    text: 'From stage design to guest management, everything was seamless. Our families are still talking about how beautiful the wedding was.',
    rating: 5,
  },
  {
    name: 'Sneha Kapoor',
    role: 'Event Host',
    text: 'Incredible attention to detail and very supportive team. They turned our charity gala into the most talked-about event of the year.',
    rating: 5,
  },
  {
    name: 'Amit Joshi',
    role: 'Product Launch',
    text: 'Professional, punctual, and creative. Mahakal Events delivered a product launch that wowed our clients and exceeded all expectations.',
    rating: 5,
  },
];

const TestimonialCard = ({ testimonial }) => (
  <div className="testimonial-card">
    <FaQuoteLeft className="testimonial-quote-icon" />
    <p className="testimonial-text">{testimonial.text}</p>
    <div className="testimonial-stars">
      {[...Array(testimonial.rating)].map((_, i) => (
        <FaStar key={i} />
      ))}
    </div>
    <div className="testimonial-author">
      <div className="testimonial-avatar">
        {testimonial.name.charAt(0)}
      </div>
      <div>
        <h6 className="testimonial-name">{testimonial.name}</h6>
        <span className="testimonial-role">{testimonial.role}</span>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      {/* <div className="container">
        <div className="text-center">
          <h2 className="testimonials-title">
            CLIENT <span>REVIEWS</span>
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
      </div> */}

      <div className="testimonials-marquee-wrapper">
        <div className="testimonials-marquee-track">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard testimonial={testimonial} key={`a-${index}`} />
          ))}
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard testimonial={testimonial} key={`b-${index}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;