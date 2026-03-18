import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageBanner from '../../components/PageBanner/PageBanner';
import { FaHeart, FaCalendarAlt, FaUser, FaArrowLeft } from 'react-icons/fa';
import './LatestNewsDetail.css';

const newsDetailData = {
  'top-10-wedding-decor-trends-2026': {
    title: 'Top 10 Wedding Decor Trends for 2026',
    date: 'March 15, 2026',
    author: 'Mahadev Events Team',
    category: 'Weddings',
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80',
    content: [
      'The wedding industry is constantly evolving, and 2026 brings a fresh wave of decor trends that blend tradition with modern aesthetics. Whether you\'re planning an intimate gathering or a grand celebration, these trends will help you create a visually stunning event.',
      'One of the biggest trends this year is the use of sustainable and eco-friendly decor elements. Couples are increasingly choosing locally sourced flowers, biodegradable materials, and reusable decorations that minimize environmental impact without compromising on beauty.',
      'Warm earth tones combined with metallic accents are dominating color palettes. Think terracotta, sage green, and dusty rose paired with gold and copper elements. These combinations create a warm, inviting atmosphere that feels both luxurious and grounded.',
      'Statement ceilings and suspended installations continue to grow in popularity. From hanging floral arrangements to draped fabrics and geometric structures, the ceiling is becoming the fifth wall of event design.',
      'Personalization is key in 2026. Custom monograms, hand-painted signage, family heirloom integrations, and bespoke centerpieces that tell the couple\'s unique story are highly sought after.',
    ],
    relatedSlugs: ['plan-corporate-event-on-budget', 'unique-birthday-party-themes-kids'],
  },
  'plan-corporate-event-on-budget': {
    title: 'How to Plan a Corporate Event on a Budget',
    date: 'March 10, 2026',
    author: 'Mahadev Events Team',
    category: 'Corporate',
    img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80',
    content: [
      'Planning a corporate event doesn\'t have to drain your company\'s budget. With smart planning and creative thinking, you can organize an impressive event that achieves your objectives while keeping costs under control.',
      'Start by clearly defining your event goals. Whether it\'s team building, product launch, or client appreciation, knowing your objectives helps prioritize spending on elements that matter most.',
      'Venue selection is often the biggest expense. Consider off-peak days (weekday events are significantly cheaper), unconventional venues, or even well-designed outdoor spaces that reduce decoration needs.',
      'Leverage technology to reduce costs. Digital invitations, virtual components for remote attendees, and social media for promotion can save thousands compared to traditional methods.',
      'Negotiate vendor packages rather than booking services individually. Many vendors offer bundled deals for corporate clients, especially for recurring events.',
    ],
    relatedSlugs: ['top-10-wedding-decor-trends-2026', 'choosing-right-entertainment-for-events'],
  },
  'unique-birthday-party-themes-kids': {
    title: '5 Unique Birthday Party Themes for Kids',
    date: 'March 5, 2026',
    author: 'Mahadev Events Team',
    category: 'Birthday',
    img: 'https://images.unsplash.com/photo-1530103862676-de8892bc952f?w=1200&q=80',
    content: [
      'Planning a birthday party for your little one? Here are five creative themes that will make their special day truly magical and memorable for all the young guests.',
      'Space Explorer Adventure: Transform your venue into a galaxy far away with starry backdrops, planet-shaped balloons, and astronaut costumes. Interactive stations like "build your own rocket" and glow-in-the-dark activities make this theme out of this world.',
      'Enchanted Garden Party: Perfect for nature-loving kids, this theme features real and artificial flowers, butterfly decorations, fairy-tale elements, and garden-inspired activities like planting seeds in decorated pots as party favors.',
      'Underwater Ocean World: Dive deep with blue and turquoise decor, sea creature balloons, bubble machines, and a fish-themed cake. Activities can include treasure hunts and ocean-themed crafts.',
      'Mini Chef Cooking Party: Let kids become little chefs with aprons, chef hats, and simple cooking stations where they can make their own pizzas, decorate cupcakes, or create fun snacks.',
    ],
    relatedSlugs: ['top-10-wedding-decor-trends-2026', 'plan-corporate-event-on-budget'],
  },
  'destination-wedding-planning-guide': {
    title: 'The Complete Guide to Destination Wedding Planning',
    date: 'February 28, 2026',
    author: 'Mahadev Events Team',
    category: 'Weddings',
    img: 'https://images.unsplash.com/photo-1544078751-58fee2a8a03b?w=1200&q=80',
    content: [
      'Destination weddings are a dream for many couples, offering a unique blend of celebration and travel. Here\'s everything you need to know to plan the perfect destination wedding.',
      'Choosing the right destination is crucial. Consider factors like weather, accessibility for guests, local marriage laws, and the overall vibe you want. Popular destinations in India include Udaipur, Goa, Jaipur, and Kerala.',
      'Budget planning for destination weddings requires extra attention. Factor in travel costs, accommodation blocks for guests, local vendor rates, and potential currency exchange considerations for international destinations.',
      'Start planning at least 12-18 months in advance. Destination weddings require more lead time for venue booking, travel arrangements, and coordination with local vendors.',
      'Communication is key. Create a dedicated wedding website with all travel details, accommodation options, local attractions, and a detailed itinerary so your guests can plan ahead.',
    ],
    relatedSlugs: ['top-10-wedding-decor-trends-2026', 'engagement-ceremony-ideas'],
  },
  'choosing-right-entertainment-for-events': {
    title: 'Choosing the Right Entertainment for Your Event',
    date: 'February 20, 2026',
    author: 'Mahadev Events Team',
    category: 'Entertainment',
    img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&q=80',
    content: [
      'Entertainment can make or break an event. The right choice keeps guests engaged and creates memorable moments, while the wrong pick can leave your audience disengaged.',
      'Know your audience. A corporate gala requires different entertainment than a wedding sangeet or a children\'s birthday party. Consider the age range, cultural preferences, and energy level of your guests.',
      'Live music always creates a special atmosphere. Whether it\'s a classical band for a formal dinner, a DJ for a high-energy dance party, or acoustic performers for an intimate gathering, live music adds an irreplaceable element.',
      'Interactive entertainment is trending. Photo booths, karaoke stations, caricature artists, and magic shows encourage guest participation and create natural conversation starters.',
      'Always have a backup plan. Technical issues with equipment, weather changes for outdoor events, or artist cancellations can happen. A reliable event planner will always have contingency entertainment options ready.',
    ],
    relatedSlugs: ['plan-corporate-event-on-budget', 'unique-birthday-party-themes-kids'],
  },
  'engagement-ceremony-ideas': {
    title: 'Creative Engagement Ceremony Ideas',
    date: 'February 15, 2026',
    author: 'Mahadev Events Team',
    category: 'Engagements',
    img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80',
    content: [
      'Your engagement ceremony marks the beautiful beginning of your journey together. Here are some creative ideas to make this milestone truly special and unique.',
      'Sunset Rooftop Celebration: Host your engagement on a rooftop venue during golden hour. The natural lighting provides stunning photos, and the intimate setting creates a romantic atmosphere.',
      'Vintage Garden Theme: Transform a garden venue with vintage furniture, mason jar lighting, lace details, and pastel florals. Add a live acoustic performance for an enchanting experience.',
      'Cultural Fusion: If you and your partner come from different backgrounds, celebrate both cultures. Blend traditional elements, cuisines, and rituals from both sides for a truly unique ceremony.',
      'Adventure-Themed: For the adventurous couple, consider a mountaintop engagement, a beach bonfire celebration, or even a hot air balloon proposal. These unique settings create unforgettable memories.',
    ],
    relatedSlugs: ['destination-wedding-planning-guide', 'top-10-wedding-decor-trends-2026'],
  },
};

const allNewsForRelated = [
  { slug: 'top-10-wedding-decor-trends-2026', title: 'Top 10 Wedding Decor Trends for 2026', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80', date: 'March 15, 2026' },
  { slug: 'plan-corporate-event-on-budget', title: 'How to Plan a Corporate Event on a Budget', img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80', date: 'March 10, 2026' },
  { slug: 'unique-birthday-party-themes-kids', title: '5 Unique Birthday Party Themes for Kids', img: 'https://images.unsplash.com/photo-1530103862676-de8892bc952f?w=400&q=80', date: 'March 5, 2026' },
  { slug: 'destination-wedding-planning-guide', title: 'The Complete Guide to Destination Wedding Planning', img: 'https://images.unsplash.com/photo-1544078751-58fee2a8a03b?w=400&q=80', date: 'February 28, 2026' },
  { slug: 'choosing-right-entertainment-for-events', title: 'Choosing the Right Entertainment for Your Event', img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80', date: 'February 20, 2026' },
  { slug: 'engagement-ceremony-ideas', title: 'Creative Engagement Ceremony Ideas', img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=80', date: 'February 15, 2026' },
];

const LatestNewsDetail = () => {
  const { slug } = useParams();
  const news = newsDetailData[slug];

  if (!news) {
    return (
      <>
        <PageBanner title="Article Not Found" breadcrumb={[{ label: 'News', link: '/news' }, { label: 'Not Found' }]} />
        <section className="news-detail-section text-center">
          <div className="container">
            <h3>Article not found</h3>
            <p className="mt-3">The article you are looking for does not exist.</p>
            <Link to="/news" className="btn news-detail-back-btn mt-4">View All News</Link>
          </div>
        </section>
      </>
    );
  }

  const relatedNews = allNewsForRelated.filter(n => news.relatedSlugs.includes(n.slug));

  return (
    <>
      <PageBanner
        title={news.category}
        breadcrumb={[
          { label: 'News', link: '/news' },
          { label: news.title.length > 30 ? news.title.substring(0, 30) + '...' : news.title },
        ]}
      />

      <section className="news-detail-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              {/* Hero Image */}
              <div className="news-detail-hero">
                <img src={news.img} alt={news.title} />
                <span className="news-detail-category">{news.category}</span>
              </div>

              {/* Meta */}
              <div className="news-detail-meta">
                <span><FaCalendarAlt /> {news.date}</span>
                <span><FaUser /> {news.author}</span>
              </div>

              {/* Title */}
              <h1 className="news-detail-title">{news.title}</h1>
              <div className="separator justify-content-start" style={{ margin: '15px 0 30px' }}>
                <span className="line"></span>
                <span className="hearts" style={{ position: 'relative', width: '24px', height: '16px', margin: '0 5px' }}>
                  <FaHeart style={{ color: '#111111', fontSize: '14px', position: 'absolute', left: '0', top: '1px' }} />
                  <FaHeart style={{ color: '#ed2553', fontSize: '14px', position: 'absolute', right: '0', zIndex: 1 }} />
                </span>
                <span className="line"></span>
              </div>

              {/* Content */}
              {news.content.map((paragraph, i) => (
                <p className="news-detail-text" key={i}>{paragraph}</p>
              ))}

              <Link to="/news" className="news-detail-back-link mt-4 d-inline-flex align-items-center gap-2">
                <FaArrowLeft /> Back to All News
              </Link>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="news-detail-sidebar">
                <h5 className="news-detail-sidebar-title">Related <span>Articles</span></h5>
                {relatedNews.map((related) => (
                  <Link to={`/news/${related.slug}`} className="news-detail-related-card" key={related.slug}>
                    <div className="news-detail-related-img">
                      <img src={related.img} alt={related.title} />
                    </div>
                    <div className="news-detail-related-info">
                      <h6>{related.title}</h6>
                      <span>{related.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LatestNewsDetail;
