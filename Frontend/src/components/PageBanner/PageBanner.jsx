import React from 'react';
import { Link } from 'react-router-dom';
import './PageBanner.css';

const PageBanner = ({ title, breadcrumb }) => {
  return (
    <section className="page-banner">
      <div className="page-banner-overlay"></div>
      <div className="container position-relative z-1 text-center">
        <h1 className="page-banner-title">{title}</h1>
        <nav className="page-banner-breadcrumb">
          <Link to="/">Home</Link>
          {breadcrumb && breadcrumb.map((item, index) => (
            <span key={index}>
              <span className="page-banner-sep">/</span>
              {item.link ? (
                <Link to={item.link}>{item.label}</Link>
              ) : (
                <span className="page-banner-current">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
};

export default PageBanner;
