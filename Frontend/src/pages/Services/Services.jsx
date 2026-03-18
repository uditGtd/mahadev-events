import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import { FaHeart } from 'react-icons/fa';
import { TbMusicHeart, TbGift, TbBellRinging, TbBuildingArch } from "react-icons/tb";
import { LiaRingSolid } from "react-icons/lia";
import { FiMapPin } from "react-icons/fi";
import './Services.css';

const servicesData = [
  {
    id: 1,
    slug: 'design-decor',
    subHeading: 'DESIGN',
    heading: 'DESIGN & DECOR',
    text: 'Most brides and grooms to be have a somewhat clear vision of what they want their wedding to look like; the venue and location, the colours and the wedding decor etc.',
    icon: 'ring',
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80',
  },
  {
    id: 2,
    slug: 'entertainment',
    subHeading: 'MUSICAL',
    heading: 'ENTERTAINMENT',
    text: 'Magnificent decor, vibrant settings, colorful lights, traditional rituals and fun-filled ambiance, wedding is all about filling the entire atmosphere with emotions.',
    icon: 'music',
    img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80',
  },
  {
    id: 3,
    slug: 'destination-weddings',
    subHeading: 'DESTINATION',
    heading: 'WEDDINGS',
    text: 'Destination weddings are the most popular thing in the Indian wedding industry right now. Most couples prefer destination weddings these days.',
    icon: 'map',
    img: 'https://images.unsplash.com/photo-1544078751-58fee2a8a03b?w=600&q=80',
  },
  {
    id: 4,
    slug: 'vendor-management',
    subHeading: 'MANAGEMENT',
    heading: 'VENDOR MANAGEMENT',
    text: 'Planning a dream wedding entirely depends on the perfect execution of all options. Every couple or family looks to make the wedding a special moment.',
    icon: 'building',
    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80',
  },
  {
    id: 5,
    slug: 'hospitality-transportation',
    subHeading: 'TRANSPORTATION',
    heading: 'HOSPITALITY & TRANSPORTATION',
    text: 'Transportation and hospitality are two very important aspects of a wedding. For everything to go as smoothly as a couple and their families want.',
    icon: 'gift',
    img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80',
  },
  {
    id: 6,
    slug: 'budget-management',
    subHeading: 'BUDGET',
    heading: 'WEDDING BUDGET MANAGEMENT',
    text: 'Wedding season is almost here with wedding bells ringing louder and chanting the names of beautiful couple who are going to enter into the new phase of life.',
    icon: 'bell',
    img: 'https://images.unsplash.com/photo-1530103862676-de8892bc952f?w=600&q=80',
  },
];

const iconMap = {
  ring: LiaRingSolid,
  music: TbMusicHeart,
  map: FiMapPin,
  building: TbBuildingArch,
  gift: TbGift,
  bell: TbBellRinging,
};

const Services = () => {
  return (
    <>
      <PageBanner
        title="Our Services"
        breadcrumb={[{ label: 'Services' }]}
      />

      <section className="services-page-section">
        <div className="container">
          <div className="text-center">
            <h2 className="services-page-title">
              WHAT WE <span>OFFER</span>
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

          <div className="row g-4 mt-4">
            {servicesData.map((service) => {
              const IconComp = iconMap[service.icon];
              return (
                <div className="col-12 col-md-6 col-lg-4" key={service.id}>
                  <div className="services-page-card">
                    <div className="services-page-card-img">
                      <div className="services-page-card-img-inner">
                        <img src={service.img} alt={service.heading} />
                      </div>
                      <div className="services-page-card-icon">
                        <IconComp />
                      </div>
                    </div>
                    <div className="services-page-card-body">
                      <span className="services-page-card-sub">{service.subHeading}</span>
                      <h5 className="services-page-card-heading">{service.heading}</h5>
                      <p className="services-page-card-text">{service.text}</p>
                      <Link to={`/services/${service.slug}`} className="services-page-card-link">
                        READ MORE
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export { servicesData };
export default Services;
