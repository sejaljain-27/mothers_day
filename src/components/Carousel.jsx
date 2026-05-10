import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { mothers } from "../data/tribute";

const SparklesIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9.93 2.25 12 7.5l2.07-5.25a.5.5 0 0 1 .9 0L17.25 8.5l4.16.34a.5.5 0 0 1 .29.88l-3.2 3.1.95 4.5a.5.5 0 0 1-.73.53L12 14.5l-3.72 2.33a.5.5 0 0 1-.73-.53l.95-4.5-3.2-3.1a.5.5 0 0 1 .29-.88l4.16-.34Z" />
  </svg>
);

const ChevronLeftIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const Badge = ({ children, className }) => (
  <div className={`carousel-badge ${className}`}>
    {children}
  </div>
);

export function Carousel() {
  const [activeIndex, setActiveIndex] = useState(Math.floor(mothers.length / 2));
  const [isPaused, setIsPaused] = useState(false);
  const autoplayIntervalRef = useRef(null);
  const autoplayDelay = 3000;
  const navigate = useNavigate();

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % mothers.length);
  };

  useEffect(() => {
    if (!isPaused) {
      autoplayIntervalRef.current = setInterval(goToNext, autoplayDelay);
    }
    return () => {
      if (autoplayIntervalRef.current) {
        clearInterval(autoplayIntervalRef.current);
      }
    };
  }, [isPaused, activeIndex]);

  const changeSlide = (newIndex) => {
    const newSafeIndex = (newIndex + mothers.length) % mothers.length;
    setActiveIndex(newSafeIndex);
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current);
    }
    if (!isPaused) {
      autoplayIntervalRef.current = setInterval(goToNext, autoplayDelay);
    }
  };

  const onDragEnd = (event, info) => {
    const dragThreshold = 75;
    const dragOffset = info.offset.x;
    if (dragOffset > dragThreshold) {
      changeSlide(activeIndex - 1);
    } else if (dragOffset < -dragThreshold) {
      changeSlide(activeIndex + 1);
    }
  };

  const handleCardClick = (id) => {
    const validRoutes = ["rekha", "usha", "diksha", "aarchi", "sarika", "kanta"];
    if (validRoutes.includes(id)) {
      navigate(`/${id}`);
    }
  };

  return (
    <section className="carousel-section">
      <div
        className="carousel-container"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="carousel-card-wrapper" data-aos="zoom-in">
          <Badge>
            <SparklesIcon className="carousel-sparkle-icon" />
            Select a Tribute
          </Badge>

          <div className="carousel-viewport">
            <motion.div
              className="carousel-track"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={onDragEnd}
            >
              {mothers.map((m, index) => (
                <Card
                  key={m.id}
                  card={m}
                  index={index}
                  activeIndex={activeIndex}
                  totalCards={mothers.length}
                  onClick={() => handleCardClick(m.id)}
                />
              ))}
            </motion.div>
          </div>

          <div className="carousel-controls">
            <button
              onClick={() => changeSlide(activeIndex - 1)}
              className="carousel-btn"
            >
              <ChevronLeftIcon className="carousel-icon-btn" />
            </button>

            <div className="carousel-dots">
              {mothers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => changeSlide(index)}
                  className={`carousel-dot ${activeIndex === index ? "active" : ""}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => changeSlide(activeIndex + 1)}
              className="carousel-btn"
            >
              <ChevronRightIcon className="carousel-icon-btn" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ card, index, activeIndex, totalCards, onClick }) {
  let offset = index - activeIndex;
  if (offset > totalCards / 2) {
    offset -= totalCards;
  } else if (offset < -totalCards / 2) {
    offset += totalCards;
  }

  const isVisible = Math.abs(offset) <= 1;
  const isMobile = window.innerWidth <= 768;

  const animate = {
    x: isMobile ? `${offset * 75}%` : `${offset * 50}%`,
    scale: offset === 0 ? 1 : 0.8,
    zIndex: totalCards - Math.abs(offset),
    opacity: isVisible ? 1 : 0,
    transition: { type: "spring", stiffness: 260, damping: 30 },
  };

  const imageSrc = "/images/mother-line-art.png";

  return (
    <motion.div
      className="carousel-item"
      style={{ transformStyle: "preserve-3d" }}
      animate={animate}
      initial={false}
      onClick={onClick}
    >
      <div className="carousel-item-inner">
        <img
          src={imageSrc}
          alt={card.alt || card.title}
          className="carousel-img"
        />
        <div className="carousel-overlay">
          <span className="carousel-label">{card.label}</span>
          <h4 className="carousel-title">{card.title}</h4>
        </div>
      </div>
    </motion.div>
  );
}
