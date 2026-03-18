import React from 'react';
import './AboutUs.css';
import petal from '../../assets/rose-pettle.png'
import { FaHeart } from 'react-icons/fa';

const AboutUs = () => {
  return (
    <>
      <section className="about-section">
        {/* Blurred Floating Petals (Dummy images used for visual effect) */}
        <img
          src={petal}
          alt="petal"
          className="floating-petal petal-left"
        />
        <img
          src={petal}
          alt="petal"
          className="floating-petal petal-right"
        />

        <div className="container text-center position-relative z-1">

          {/* Main Title */}
          <h2 className="about-title">
            ABOUT <span>MAHADEV EVENTS</span>
          </h2>

          {/* Custom Separator */}
          <div className="separator">
            <span className="line"></span>
            <span className="hearts" style={{ position: 'relative', width: '24px', height: '16px', margin: '0 5px' }}>
              <FaHeart style={{ color: '#111111', fontSize: '14px', position: 'absolute', left: '0', top: '1px' }} />
              <FaHeart style={{ color: '#ed2553', fontSize: '14px', position: 'absolute', right: '0', zIndex: 1 }} />
            </span>
            <span className="line"></span>
          </div>

          {/* Highlighted Paragraph */}
          <p className="about-highlight mb-4">
            'MAHADEV EVENTS WEDDINGS' ENTERS INTO THE INDIAN WEDDING PLANNING INDUSTRY IN 2016 AND HAS SINCE BEEN AN INTEGRAL PART OF THE SUCCESSFUL HOSTING OF MANY WEDDINGS.
          </p>

          {/* Regular Description Paragraph */}
          <p className="about-desc mb-5">
            We are a young team that intends to change the way wedding planning is done in the country and help families and couples bring down the usual huge costs involved in hosting an elaborate wedding party.
          </p>

          {/* Read More Button */}
          <button className="btn btn-read-more">Read More</button>

        </div>
      </section>

    </>
  );
};

export default AboutUs;