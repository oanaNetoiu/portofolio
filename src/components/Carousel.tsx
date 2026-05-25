import React, { useState, useEffect, useRef } from 'react';
import { carouselItems } from '../data/portfolioData';
import type { CarouselItem } from '../types';
interface PopupProps {
  item: CarouselItem;
  onClose: () => void;
}

const Popup: React.FC<PopupProps> = ({ item, onClose }) => (
  <div className="popup-overlay" onClick={onClose}>
    <div className="popup-content" onClick={e => e.stopPropagation()}>
      <button className="popup-close" onClick={onClose}>×</button>
      <img src={item.imageUrl} alt={item.title} className="popup-image" />
      <h3>{item.title}</h3>
      <p className="popup-date">{item.date}</p>
      <p className="popup-description">{item.description}</p>
    </div>
  </div>
);

const Carousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedItem, setSelectedItem] = useState<CarouselItem | null>(null);
  const intervalRef = useRef<number | null>(null);

  const stopAutoScroll = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startAutoScroll = () => {
    stopAutoScroll(); // curăță intervalul vechi înainte să creezi unul nou
    intervalRef.current = window.setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % carouselItems.length);
    }, 3000);
  };

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll(); // curățenie la unmount
  }, []);

  const goTo = (index: number) => {
    setCurrentIndex(index);
    startAutoScroll(); // resetează timer-ul la click manual
  };

  const goPrev = () => goTo((currentIndex - 1 + carouselItems.length) % carouselItems.length);
  const goNext = () => goTo((currentIndex + 1) % carouselItems.length);

  return (
    <section id="cv-section" className="carousel-section">
      <h2>Diplome & Participări</h2>

      <div
        className="carousel"
        onMouseEnter={stopAutoScroll}
        onMouseLeave={startAutoScroll}
      >
        <button className="carousel-arrow left" onClick={goPrev}>‹</button>

        <div
          className="carousel-track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {carouselItems.map(item => (
            <div
              key={item.id}
              className="carousel-item"
              onClick={() => setSelectedItem(item)}
              title="Click pentru detalii"
            >
              <img src={item.imageUrl} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.date}</p>
              <span className="click-hint">👆 Click pentru detalii</span>
            </div>
          ))}
        </div>

        <button className="carousel-arrow right" onClick={goNext}>›</button>

        {/* Punctele de navigare */}
        <div className="carousel-dots">
          {carouselItems.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === currentIndex ? 'active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>

      {/* Pop-up la click */}
      {selectedItem && (
        <Popup item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </section>
  );
};

export default Carousel;