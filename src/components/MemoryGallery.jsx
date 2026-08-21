import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Heart, X, Maximize2, ChevronLeft, ChevronRight, Sparkles, LayoutGrid, Layers } from 'lucide-react';

export default function MemoryGallery({ gallery }) {
  const [activePhoto, setActivePhoto] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState('carousel'); // 'carousel' or 'grid'

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % gallery.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  return (
    <div className="gallery-section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title-box"
      >
        <div className="title-icon-badge">
          <Camera size={28} color="#ff6b81" />
        </div>
        <h2>Our Precious Memories</h2>
        <p>Moments with you that I will cherish forever 💕</p>

        {/* View Mode Toggle */}
        <div className="view-toggle-bar">
          <button
            className={`toggle-btn ${viewMode === 'carousel' ? 'active' : ''}`}
            onClick={() => setViewMode('carousel')}
          >
            <Layers size={16} /> 3D Carousel
          </button>
          <button
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid size={16} /> Grid Gallery
          </button>
        </div>
      </motion.div>

      {/* 3D Carousel View */}
      {viewMode === 'carousel' && (
        <div className="carousel-container">
          <button className="nav-btn prev-btn" onClick={handlePrev} title="Previous Memory">
            <ChevronLeft size={28} />
          </button>

          <div className="carousel-track">
            <AnimatePresence mode="wait">
              {gallery.map((photo, index) => {
                if (index !== currentIndex) return null;
                return (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, scale: 0.8, rotateY: 45 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.8, rotateY: -45 }}
                    transition={{ duration: 0.5 }}
                    className="featured-memory-card glass-card"
                    onClick={() => setActivePhoto(photo)}
                  >
                    <div className="tape-sticker top-left"></div>
                    <div className="tape-sticker top-right"></div>

                    <div className="featured-image-box">
                      <img src={photo.url} alt={photo.title} />
                      <div className="card-badge">
                        <Sparkles size={14} color="#ffeaa7" /> {photo.date}
                      </div>
                      <div className="zoom-hint">
                        <Maximize2 size={22} />
                      </div>
                    </div>

                    <div className="featured-card-info">
                      <h3>
                        {photo.title} <Heart size={20} fill="#ff4757" color="#ff4757" />
                      </h3>
                      <p>{photo.caption}</p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <button className="nav-btn next-btn" onClick={handleNext} title="Next Memory">
            <ChevronRight size={28} />
          </button>
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="polaroid-grid">
          {gallery.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
              className={`polaroid-card rotate-${(i % 3) - 1}`}
              onClick={() => setActivePhoto(photo)}
            >
              <div className="photo-wrapper">
                <img src={photo.url} alt={photo.title} />
                <div className="hover-overlay">
                  <Maximize2 size={24} color="#fff" />
                </div>
              </div>
              <div className="polaroid-caption">
                <h3>{photo.title}</h3>
                <p>{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setActivePhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="lightbox-content glass-card"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setActivePhoto(null)}>
                <X size={24} />
              </button>
              <img src={activePhoto.url} alt={activePhoto.title} className="lightbox-img" />
              <div className="lightbox-details">
                <h3>
                  {activePhoto.title} <Heart size={20} fill="#ff4757" color="#ff4757" />
                </h3>
                <p>{activePhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
