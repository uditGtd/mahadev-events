import React, { useState, useRef, useCallback } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import { FaHeart } from 'react-icons/fa';
import { FiZoomIn, FiZoomOut, FiX } from 'react-icons/fi';
import './Gallery.css';

const eventsData = [
  { id: 1, category: 'Weddings', title: 'Classic Floral Wedding', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80' },
  { id: 2, category: 'Birthday Party', title: 'Kids Theme Party', img: 'https://images.unsplash.com/photo-1530103862676-de8892bc952f?w=600&q=80' },
  { id: 3, category: 'Concerts', title: 'Summer Music Fest', img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80' },
  { id: 4, category: 'Engagements', title: 'Sunset Ring Exchange', img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80' },
  { id: 5, category: 'Official Events', title: 'Annual Tech Conference', img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80' },
  { id: 6, category: 'Weddings', title: 'Beachfront Nuptials', img: 'https://images.unsplash.com/photo-1544078751-58fee2a8a03b?w=600&q=80' },
  { id: 7, category: 'Birthday Party', title: 'Surprise 30th Bash', img: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&q=80' },
  { id: 8, category: 'Official Events', title: 'Corporate Gala Dinner', img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80' },
  { id: 9, category: 'Concerts', title: 'Acoustic Night', img: 'https://images.unsplash.com/photo-1470229722913-7c090be5c5a4?w=600&q=80' },
  { id: 10, category: 'Weddings', title: 'Garden Wedding', img: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&q=80' },
  { id: 11, category: 'Engagements', title: 'Rooftop Proposal', img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=600&q=80' },
  { id: 12, category: 'Official Events', title: 'Product Launch', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80' },
];

const filters = ['All', 'Weddings', 'Birthday Party', 'Concerts', 'Engagements', 'Official Events'];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [modalImage, setModalImage] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const posStart = useRef({ x: 0, y: 0 });

  const filteredEvents = activeFilter === 'All'
    ? eventsData
    : eventsData.filter(event => event.category === activeFilter);

  const openModal = (event) => {
    const fullImg = event.img.replace(/[?&]w=\d+/, '').replace(/[?&]q=\d+/, '');
    setModalImage({ ...event, fullImg: fullImg || event.img });
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalImage(null);
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
    document.body.style.overflow = '';
  };

  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 0.5, 5));
  const zoomOut = () => {
    setZoomLevel(prev => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  };

  const handleMouseDown = useCallback((e) => {
    if (zoomLevel <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    posStart.current = { ...position };
  }, [zoomLevel, position]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    setPosition({
      x: posStart.current.x + (e.clientX - dragStart.current.x),
      y: posStart.current.y + (e.clientY - dragStart.current.y),
    });
  }, [isDragging]);

  const handleMouseUp = useCallback(() => setIsDragging(false), []);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      setZoomLevel(prev => Math.min(prev + 0.25, 5));
    } else {
      setZoomLevel(prev => {
        const next = Math.max(prev - 0.25, 1);
        if (next === 1) setPosition({ x: 0, y: 0 });
        return next;
      });
    }
  }, []);

  return (
    <>
      <PageBanner
        title="Gallery"
        breadcrumb={[{ label: 'Gallery' }]}
      />

      <section className="gallery-page-section">
        <div className="container">
          <div className="text-center">
            <h2 className="gallery-page-title">
              EVENT <span>GALLERY</span>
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

          <div className="d-flex justify-content-center flex-wrap mb-5 mt-4">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`btn gallery-page-filter-btn m-2 ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {filteredEvents.map((event) => (
              <div key={event.id} className="col-12 col-md-6 col-lg-3">
                <div className="gallery-page-card" onClick={() => openModal(event)}>
                  <img src={event.img} alt={event.title} className="gallery-page-card-img" />
                  <div className="gallery-page-card-overlay">
                    <span>{event.title}</span>
                  </div>
                </div>
              </div>
            ))}
            {filteredEvents.length === 0 && (
              <div className="col-12 text-center text-muted mt-5">
                <h5 className="fw-light">No images found for this category.</h5>
              </div>
            )}
          </div>
        </div>

        {/* Modal */}
        {modalImage && (
          <div className="gallery-modal-overlay" onClick={closeModal}>
            <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="gallery-modal-controls">
                <button className="gallery-modal-btn" onClick={zoomIn}><FiZoomIn /></button>
                <span className="gallery-modal-zoom-level">{Math.round(zoomLevel * 100)}%</span>
                <button className="gallery-modal-btn" onClick={zoomOut}><FiZoomOut /></button>
                <button className="gallery-modal-btn gallery-modal-close" onClick={closeModal}><FiX /></button>
              </div>
              <div
                className="gallery-modal-img-container"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onWheel={handleWheel}
                style={{ cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
              >
                <img
                  src={modalImage.fullImg}
                  alt={modalImage.title}
                  className="gallery-modal-img"
                  style={{ transform: `scale(${zoomLevel}) translate(${position.x / zoomLevel}px, ${position.y / zoomLevel}px)` }}
                  draggable={false}
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Gallery;
