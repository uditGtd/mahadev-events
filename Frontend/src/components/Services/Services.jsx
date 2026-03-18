import React from 'react';
import './Services.css';
import petal from '../../assets/rose-pettle.png';
// Importing elegant line-art icons from react-icons
import { TbMusicHeart, TbGift, TbBellRinging, TbBuildingArch } from "react-icons/tb";
import { LiaRingSolid, LiaHeartSolid } from "react-icons/lia";
import { FiMapPin } from "react-icons/fi";
import { FaHeart } from 'react-icons/fa';

const Services = () => {
  // Common style for all icons to match the image's thin line-art aesthetic
  const iconStyles = { fontSize: "55px", color: "#111111", strokeWidth: "1" };

  const servicesData = [
    {
      id: 1,
      subHeading: 'DESIGN',
      heading: 'DESIGN & DÉCOR',
      text: 'Most brides and grooms to be have a somewhat clear vision of what they want their wedding to look like; the venue and location, the colours and the wedding décor etc.',
      icon: <LiaRingSolid style={iconStyles} />
    },
    {
      id: 2,
      subHeading: 'MUSICAL',
      heading: 'ENTERTAINMENT',
      text: 'Magnificent décor, vibrant settings, colorful lights, traditional rituals and fun-filled ambiance, wedding is all about filling the entire atmosphere with emotions, excitement and happiness.',
      icon: <TbMusicHeart style={iconStyles} />
    },
    {
      id: 3,
      subHeading: 'DESTINATION',
      heading: 'WEDDINGS',
      text: 'Destination weddings are the most popular thing in the Indian wedding industry right now. Most couples prefer destination weddings these days because it allows',
      // Combining a map pin with a heart for destination wedding vibe
      icon: (
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <FiMapPin style={iconStyles} />
          {/* <LiaHeartSolid style={{ position: 'absolute', top: '10px', right: '-10px', fontSize: '24px', color: '#ed2553' }} /> */}
        </div>
      )
    },
    {
      id: 4,
      subHeading: 'MANAGEMENT',
      heading: 'VENDOR MANAGEMENT',
      text: 'Planning a dream wedding entirely depends on the perfect execution of all options. Every couple or family looks to make the wedding a special moment cherished for eternity.',
      icon: <TbBuildingArch style={iconStyles} />
    },
    {
      id: 5,
      subHeading: 'TRANSPORTATION',
      heading: 'HOSPITALITY & TRANSPORTATION',
      text: 'Transportation and hospitality are two very important aspects of a wedding. For everything to go as smoothly as a couple and their families want, these two aspects have to be very carefully taken care of.',
      icon: <TbGift style={iconStyles} />
    },
    {
      id: 6,
      subHeading: 'BUDGET MANAGEMENT',
      heading: 'WEDDING BUDGET MANAGEMENT',
      text: 'Wedding season is almost here with wedding bells ringing louder and chanting the names of beautiful couple who are going to enter into the new phase of life.',
      icon: <TbBellRinging style={iconStyles} />
    }
  ];

  return (
    <section className="services-section">
      <img src={petal} alt="" className="floating-petal services-petal-1" />
      <img src={petal} alt="" className="floating-petal services-petal-2" />
      <div className="container">
        
        <div className="text-center">
          <h2 className="services-title">
            OUR <span>SERVICES</span>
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

        <div className="row mt-5 pt-3">
          {servicesData.map((service) => (
            <div className="col-lg-4 col-md-6 mb-5 pb-3" key={service.id}>
              <div className="service-card">
                
                {/* Dynamically Rendering the React Icon */}
                <div className="service-icon d-flex align-items-center justify-content-center">
                  {service.icon}
                </div>
                
                <div className="service-content">
                  <h4 className="service-subheading">{service.subHeading}</h4>
                  <h3 className="service-heading">{service.heading}</h3>
                  <div className="service-divider"></div>
                  <p className="service-text">{service.text}</p>
                  <a href="#" className="read-more-link">READ MORE</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-3">
          <button className="btn btn-all-services">All Services</button>
        </div>

      </div>
    </section>
  );
};

export default Services;