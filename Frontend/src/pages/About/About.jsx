import React from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { FaHeart, FaCheckCircle } from 'react-icons/fa';
import './About.css';
import Work from '../../components/Work/Work';

const About = () => {
  return (
    <>
      <PageBanner
        title="About Us"
        breadcrumb={[{ label: 'About Us' }]}
      />

      {/* About Intro */}
      <section className="about-page-section">
        <div className="container">
          <div className="text-center">
            <h2 className="about-page-title">
              ABOUT <span>MAHADEV EVENTS WEDDINGS</span>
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

          <div className="row mt-5 align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="about-page-img-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80"
                  alt="About Mahadev Events"
                  className="about-page-img"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <h3 className="about-page-subtitle">
                We Create <span>Unforgettable</span> Moments
              </h3>
              <p className="about-page-text">
                'MAHADEV EVENTS WEDDINGS' entered into the Indian wedding planning industry in 2016 and has since been an integral part of the successful hosting of many weddings. We are a young team that intends to change the way wedding planning is done in the country.
              </p>
              <p className="about-page-text">
                We help families and couples bring down the usual huge costs involved in hosting an elaborate wedding party while ensuring every detail is handled with utmost care and professionalism.
              </p>

              <div className="about-page-features mt-4">
                {['Experienced Team', 'Budget Friendly', 'Creative Designs', 'End-to-End Planning', 'Vendor Management', '24/7 Support'].map((item, i) => (
                  <div className="about-page-feature" key={i}>
                    <FaCheckCircle />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <Work/>
      {/* <section className="about-stats-section">
        <div className="container">
          <div className="row text-center">
            {[
              { number: '500+', label: 'Events Completed' },
              { number: '350+', label: 'Happy Clients' },
              { number: '8+', label: 'Years Experience' },
              { number: '50+', label: 'Team Members' },
            ].map((stat, i) => (
              <div className="col-6 col-md-3 mb-4 mb-md-0" key={i}>
                <h3 className="about-stat-number">{stat.number}</h3>
                <p className="about-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Mission & Vision */}
      <section className="about-mission-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="about-mission-card">
                <h4 className="about-mission-heading">Our <span>Mission</span></h4>
                <p>To make every celebration a masterpiece by combining creativity, precision, and passion. We strive to deliver events that exceed expectations and create lasting memories for our clients and their families.</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="about-mission-card">
                <h4 className="about-mission-heading">Our <span>Vision</span></h4>
                <p>To become India's most trusted and innovative event management company, known for transforming dreams into reality with elegance and perfection at every step.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
