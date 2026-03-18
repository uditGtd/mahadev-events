import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import { FaHeart, FaCalendarAlt } from 'react-icons/fa';
import './LatestNews.css';
import '../../components/LatestNews/LatestNews.css';

const allNewsData = [
  {
    id: 1,
    slug: 'top-10-wedding-decor-trends-2026',
    title: 'Top 10 Wedding Decor Trends for 2026',
    excerpt: 'Discover the latest wedding decoration trends that are taking the industry by storm this year.',
    date: 'March 15, 2026',
    category: 'Weddings',
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80',
  },
  {
    id: 2,
    slug: 'plan-corporate-event-on-budget',
    title: 'How to Plan a Corporate Event on a Budget',
    excerpt: 'Smart tips and strategies to organize a memorable corporate event without breaking the bank.',
    date: 'March 10, 2026',
    category: 'Corporate',
    img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80',
  },
  {
    id: 3,
    slug: 'unique-birthday-party-themes-kids',
    title: '5 Unique Birthday Party Themes for Kids',
    excerpt: "Make your child's birthday unforgettable with these creative and fun party theme ideas.",
    date: 'March 5, 2026',
    category: 'Birthday',
    img: 'https://images.unsplash.com/photo-1530103862676-de8892bc952f?w=600&q=80',
  },
  {
    id: 4,
    slug: 'destination-wedding-planning-guide',
    title: 'The Complete Guide to Destination Wedding Planning',
    excerpt: 'Everything you need to know about planning the perfect destination wedding in India and abroad.',
    date: 'February 28, 2026',
    category: 'Weddings',
    img: 'https://images.unsplash.com/photo-1544078751-58fee2a8a03b?w=600&q=80',
  },
  {
    id: 5,
    slug: 'choosing-right-entertainment-for-events',
    title: 'Choosing the Right Entertainment for Your Event',
    excerpt: 'A guide to selecting the perfect entertainment that matches your event theme and audience.',
    date: 'February 20, 2026',
    category: 'Entertainment',
    img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80',
  },
  {
    id: 6,
    slug: 'engagement-ceremony-ideas',
    title: 'Creative Engagement Ceremony Ideas',
    excerpt: 'Unique and memorable ways to celebrate your engagement with style and elegance.',
    date: 'February 15, 2026',
    category: 'Engagements',
    img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80',
  },
];

const LatestNewsPage = () => {
  return (
    <>
      <PageBanner
        title="Latest News"
        breadcrumb={[{ label: 'Latest News' }]}
      />

      <section className="news-page-section">
        <div className="container">
          <div className="text-center">
            <h2 className="news-page-title">
              Latest <span>News</span>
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
            {allNewsData.map((news) => (
              <div key={news.id} className="col-12 col-md-6 col-lg-4">
                <Link to={`/news/${news.slug}`} className="text-decoration-none">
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
                      <span className="news-read-more">READ MORE</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export { allNewsData };
export default LatestNewsPage;
