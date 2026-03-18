import React from 'react';
import './LatestNews.css';
import petal from '../../assets/rose-pettle.png';
import { FaHeart, FaCalendarAlt } from 'react-icons/fa';

const newsData = [
  {
    id: 1,
    title: 'Top 10 Wedding Decor Trends for 2026',
    excerpt: 'Discover the latest wedding decoration trends that are taking the industry by storm this year.',
    date: 'March 15, 2026',
    category: 'Weddings',
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80',
  },
  {
    id: 2,
    title: 'How to Plan a Corporate Event on a Budget',
    excerpt: 'Smart tips and strategies to organize a memorable corporate event without breaking the bank.',
    date: 'March 10, 2026',
    category: 'Corporate',
    img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80',
  },
  {
    id: 3,
    title: '5 Unique Birthday Party Themes for Kids',
    excerpt: 'Make your child\'s birthday unforgettable with these creative and fun party theme ideas.',
    date: 'March 5, 2026',
    category: 'Birthday',
    img: 'https://images.unsplash.com/photo-1530103862676-de8892bc952f?w=600&q=80',
  },
];

const LatestNews = () => {
  return (
    <section className="latest-news-section">
      <img src={petal} alt="" className="floating-petal news-petal-1" />
      <img src={petal} alt="" className="floating-petal news-petal-2" />
      <div className="container">
        <div className="text-center">
          <h2 className="latest-news-title">
            LATEST <span>NEWS</span>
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
          {newsData.map((news) => (
            <div key={news.id} className="col-12 col-md-6 col-lg-4">
              <div className="news-card">
                <img src={news.img} alt={news.title} className="news-img" />
                <span className="news-category">{news.category}</span>
                <div className="news-overlay">
                  <div className="news-date">
                    <FaCalendarAlt />
                    <span>{news.date}</span>
                  </div>
                  <h5 className="news-heading">{news.title}</h5>
                  <p className="news-excerpt">{news.excerpt}</p>
                  <a href="#" className="news-read-more">READ MORE</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <button className="btn btn-all-news">See More</button>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
