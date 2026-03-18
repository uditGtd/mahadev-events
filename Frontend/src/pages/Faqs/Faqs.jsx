import React, { useState } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { FaHeart, FaChevronDown } from 'react-icons/fa';
import './Faqs.css';

const faqsData = [
  {
    category: 'General',
    questions: [
      { q: 'What types of events do you organize?', a: 'We organize weddings, birthday parties, corporate events, concerts, engagements, social gatherings, product launches, and all types of celebrations.' },
      { q: 'How far in advance should I book?', a: 'We recommend booking at least 3-6 months in advance for weddings and large events. For smaller events, 1-2 months is usually sufficient.' },
      { q: 'Do you offer customized event packages?', a: 'Yes, every event we plan is fully customized to match your vision, preferences, and budget. We don\'t believe in one-size-fits-all solutions.' },
    ],
  },
  {
    category: 'Pricing',
    questions: [
      { q: 'How does your pricing work?', a: 'Our pricing depends on the type, scale, and specific requirements of your event. We provide detailed quotes after an initial consultation to understand your needs.' },
      { q: 'Is there a minimum budget requirement?', a: 'We work with a wide range of budgets. During our consultation, we\'ll discuss what\'s achievable within your budget and suggest the best options.' },
      { q: 'Are there any hidden charges?', a: 'No, we believe in complete transparency. All costs are discussed upfront and included in your detailed proposal before any commitment.' },
    ],
  },
  {
    category: 'Services',
    questions: [
      { q: 'Do you handle venue selection?', a: 'Yes, we assist in selecting the perfect venue based on your guest count, theme, location preferences, and budget. We have partnerships with various venues.' },
      { q: 'Can you manage destination weddings?', a: 'Absolutely! Destination weddings are our specialty. We handle everything from travel logistics to local vendor coordination at your chosen destination.' },
      { q: 'Do you provide photography and videography?', a: 'We work with top photographers and videographers in the industry. We\'ll recommend the best professionals that match your style and budget.' },
    ],
  },
  {
    category: 'Process',
    questions: [
      { q: 'What is your planning process?', a: 'Our process starts with a consultation, followed by concept development, vendor sourcing, detailed planning, rehearsals, and finally flawless execution on the event day.' },
      { q: 'Will I have a dedicated event coordinator?', a: 'Yes, every client gets a dedicated event coordinator who will be your single point of contact throughout the entire planning and execution process.' },
      { q: 'What happens on the day of the event?', a: 'Our full team is on-site to manage every aspect — from vendor coordination to timeline management — so you can relax and enjoy your special day.' },
    ],
  },
];

const categories = ['All', ...faqsData.map(s => s.category)];

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredFaqs = activeFilter === 'All'
    ? faqsData
    : faqsData.filter(s => s.category === activeFilter);

  let globalIndex = 0;

  return (
    <>
      <PageBanner
        title="FAQ's"
        breadcrumb={[{ label: "FAQ's" }]}
      />

      <section className="faqs-page-section">
        <div className="container">
          <div className="text-center">
            <h2 className="faqs-page-title">
              FREQUENTLY ASKED <span>QUESTIONS</span>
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

          {/* Filter Bar */}
          <div className="d-flex justify-content-center flex-wrap mb-5 mt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`btn faqs-page-filter-btn m-2 ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => { setActiveFilter(cat); setActiveIndex(null); }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="row">
            <div className="col-lg-8 mx-auto">
              {filteredFaqs.map((section, sectionIdx) => (
                <div key={sectionIdx} className="faqs-page-category">
                  <h4 className="faqs-page-category-title">{section.category}</h4>
                  {section.questions.map((faq) => {
                    const idx = globalIndex++;
                    return (
                      <div
                        key={idx}
                        className={`faqs-page-item ${activeIndex === idx ? 'active' : ''}`}
                      >
                        <button
                          className="faqs-page-question"
                          onClick={() => toggleFaq(idx)}
                        >
                          <span>{faq.q}</span>
                          <FaChevronDown className="faqs-page-icon" />
                        </button>
                        <div className="faqs-page-answer">
                          <p>{faq.a}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Faqs;
