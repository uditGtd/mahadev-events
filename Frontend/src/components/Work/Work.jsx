import React from 'react';
import { FaEnvelopeOpenText, FaUsers, FaRing, FaCalendarCheck } from 'react-icons/fa';
import './Work.css';

const Work = () => {
  return (
    <section className="work-section">
      {/* Background Overlay */}
      <div className="work-overlay"></div>

      <div className="container work-content">
        <div className="row justify-content-center text-center">

          {/* Stat 1: Guests Invited */}
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="work-circle">
              <div className="work-icon-wrapper">
                <FaEnvelopeOpenText />
              </div>
              <h3 className="work-number">12578</h3>
              <p className="work-label">Guests Invited</p>
            </div>
          </div>

          {/* Stat 2: People Involved */}
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="work-circle">
              <div className="work-icon-wrapper">
                <FaUsers />
              </div>
              <h3 className="work-number">34</h3>
              <p className="work-label">People Involved</p>
            </div>
          </div>

          {/* Stat 3: Weddings Planned */}
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="work-circle">
              <div className="work-icon-wrapper">
                <FaRing />
              </div>
              <h3 className="work-number">45</h3>
              <p className="work-label">Weddings Planned</p>
            </div>
          </div>

          {/* Stat 4: Events */}
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="work-circle">
              <div className="work-icon-wrapper">
                <FaCalendarCheck />
              </div>
              <h3 className="work-number">72</h3>
              <p className="work-label">Events</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Work;
