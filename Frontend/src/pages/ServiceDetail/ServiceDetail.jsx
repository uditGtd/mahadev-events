import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import { FaHeart, FaCheckCircle } from 'react-icons/fa';
import './ServiceDetail.css';

const servicesDetailData = {
  'design-decor': {
    subHeading: 'DESIGN',
    heading: 'Design & Decor',
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80',
    description: 'Most brides and grooms to be have a somewhat clear vision of what they want their wedding to look like; the venue and location, the colours and the wedding decor etc. Our design and decor team works closely with you to bring your dream vision to life with stunning setups that leave lasting impressions.',
    longDescription: 'From floral arrangements to lighting design, stage setup to table decor, we handle every visual element of your event. Our team stays updated with the latest trends in event decoration while also respecting traditional aesthetics that make Indian celebrations so special. We source the finest materials and work with skilled artisans to create bespoke decor elements that are uniquely yours.',
    features: ['Theme Conceptualization', 'Floral Arrangements', 'Stage Design', 'Lighting & Ambiance', 'Table Settings', 'Entrance Decor', 'Photo Booth Setup', 'Custom Props'],
    gallery: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80',
      'https://images.unsplash.com/photo-1544078751-58fee2a8a03b?w=400&q=80',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=80',
    ],
  },
  'entertainment': {
    subHeading: 'MUSICAL',
    heading: 'Entertainment',
    img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=80',
    description: 'Magnificent decor, vibrant settings, colorful lights, traditional rituals and fun-filled ambiance, wedding is all about filling the entire atmosphere with emotions, excitement and happiness.',
    longDescription: 'We curate entertainment experiences that keep your guests engaged and energized throughout the event. From live bands and DJs to traditional performers and interactive acts, we bring the perfect mix of entertainment tailored to your event theme and audience.',
    features: ['Live Bands & Musicians', 'DJ Services', 'Traditional Performers', 'Dance Troupes', 'Anchor & Emcee', 'Sound & Light Systems', 'Special Effects (Fireworks, Confetti)', 'Interactive Entertainment'],
    gallery: [
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80',
      'https://images.unsplash.com/photo-1470229722913-7c090be5c5a4?w=400&q=80',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80',
    ],
  },
  'destination-weddings': {
    subHeading: 'DESTINATION',
    heading: 'Destination Weddings',
    img: 'https://images.unsplash.com/photo-1544078751-58fee2a8a03b?w=1200&q=80',
    description: 'Destination weddings are the most popular thing in the Indian wedding industry right now. Most couples prefer destination weddings these days because it allows them to celebrate in a unique and memorable setting.',
    longDescription: 'We specialize in planning and executing destination weddings across India and abroad. From selecting the perfect location to managing travel logistics, accommodation, local vendor coordination, and cultural experiences, we ensure your destination wedding is a seamless and magical experience for you and all your guests.',
    features: ['Venue Scouting', 'Travel & Accommodation', 'Local Vendor Coordination', 'Guest Management', 'Cultural Experiences', 'Pre-Wedding Events', 'Legal Documentation', 'Emergency Support'],
    gallery: [
      'https://images.unsplash.com/photo-1544078751-58fee2a8a03b?w=400&q=80',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80',
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400&q=80',
    ],
  },
  'vendor-management': {
    subHeading: 'MANAGEMENT',
    heading: 'Vendor Management',
    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80',
    description: 'Planning a dream wedding entirely depends on the perfect execution of all options. Every couple or family looks to make the wedding a special moment cherished for eternity.',
    longDescription: 'Our vendor management service takes the stress out of coordinating multiple service providers. We have a curated network of trusted vendors — from caterers and florists to photographers and decorators — and we manage all communications, negotiations, and quality checks on your behalf.',
    features: ['Vendor Sourcing & Shortlisting', 'Price Negotiation', 'Contract Management', 'Quality Assurance', 'Timeline Coordination', 'Payment Management', 'Backup Vendor Plans', 'Day-of Vendor Coordination'],
    gallery: [
      'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80',
    ],
  },
  'hospitality-transportation': {
    subHeading: 'TRANSPORTATION',
    heading: 'Hospitality & Transportation',
    img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80',
    description: 'Transportation and hospitality are two very important aspects of a wedding. For everything to go as smoothly as a couple and their families want, these two aspects have to be very carefully taken care of.',
    longDescription: 'We ensure your guests receive a warm welcome and comfortable experience from arrival to departure. Our hospitality and transportation services cover airport transfers, hotel bookings, welcome kits, shuttle services between venues, and on-ground guest assistance throughout the event.',
    features: ['Airport Transfers', 'Hotel Bookings', 'Welcome Kits & Hampers', 'Shuttle Services', 'Guest Assistance Desk', 'VIP Arrangements', 'Local Travel Planning', 'Farewell Coordination'],
    gallery: [
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80',
      'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80',
    ],
  },
  'budget-management': {
    subHeading: 'BUDGET',
    heading: 'Wedding Budget Management',
    img: 'https://images.unsplash.com/photo-1530103862676-de8892bc952f?w=1200&q=80',
    description: 'Wedding season is almost here with wedding bells ringing louder and chanting the names of beautiful couples who are going to enter into the new phase of life.',
    longDescription: 'Our budget management service ensures you get the maximum value for every rupee spent. We help you allocate your budget wisely across all event aspects, find cost-effective alternatives without compromising quality, and keep detailed records so there are no surprises.',
    features: ['Budget Planning & Allocation', 'Cost Optimization', 'Vendor Price Comparison', 'Expense Tracking', 'Payment Scheduling', 'Contingency Fund Planning', 'Transparent Reporting', 'Post-Event Reconciliation'],
    gallery: [
      'https://images.unsplash.com/photo-1530103862676-de8892bc952f?w=400&q=80',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400&q=80',
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80',
    ],
  },
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = servicesDetailData[slug];

  if (!service) {
    return (
      <>
        <PageBanner title="Service Not Found" breadcrumb={[{ label: 'Services', link: '/services' }, { label: 'Not Found' }]} />
        <section className="service-detail-section text-center">
          <div className="container">
            <h3>Service not found</h3>
            <p className="mt-3">The service you are looking for does not exist.</p>
            <Link to="/services" className="btn service-detail-back-btn mt-4">View All Services</Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageBanner
        title={service.heading}
        breadcrumb={[
          { label: 'Services', link: '/services' },
          { label: service.heading },
        ]}
      />

      <section className="service-detail-section">
        <div className="container">
          {/* Hero Image */}
          <div className="service-detail-hero">
            <img src={service.img} alt={service.heading} />
          </div>

          <div className="row mt-5">
            <div className="col-lg-8">
              <span className="service-detail-sub">{service.subHeading}</span>
              <h2 className="service-detail-heading">
                {service.heading.split(' ')[0]} <span>{service.heading.split(' ').slice(1).join(' ')}</span>
              </h2>
              <div className="separator justify-content-start" style={{ margin: '15px 0 30px' }}>
                <span className="line"></span>
                <span className="hearts" style={{ position: 'relative', width: '24px', height: '16px', margin: '0 5px' }}>
                  <FaHeart style={{ color: '#111111', fontSize: '14px', position: 'absolute', left: '0', top: '1px' }} />
                  <FaHeart style={{ color: '#ed2553', fontSize: '14px', position: 'absolute', right: '0', zIndex: 1 }} />
                </span>
                <span className="line"></span>
              </div>

              <p className="service-detail-text">{service.description}</p>
              <p className="service-detail-text">{service.longDescription}</p>
            </div>

            <div className="col-lg-4">
              <div className="service-detail-features">
                <h5 className="service-detail-features-title">What's <span>Included</span></h5>
                {service.features.map((feature, i) => (
                  <div className="service-detail-feature" key={i}>
                    <FaCheckCircle />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery */}
          <div className="mt-5 pt-4">
            <h4 className="service-detail-gallery-title">Related <span>Gallery</span></h4>
            <div className="row g-4 mt-2">
              {service.gallery.map((img, i) => (
                <div className="col-12 col-md-4" key={i}>
                  <div className="service-detail-gallery-img">
                    <img src={img} alt={`${service.heading} ${i + 1}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-5 pt-4">
            <Link to="/contact" className="btn service-detail-cta-btn">Book This Service</Link>
            <Link to="/services" className="btn service-detail-back-btn ms-3">All Services</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
