import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";

const sarikaPhotos = [
  "/images/sarika/media__1778401532567.jpg",
];

const quotes = [
  "A mother’s strength often goes unnoticed, but it is the foundation of a family.",
  "You manage your family with endless care, patience, and love.",
];

export function SarikaPage() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const messageLines = [
    "You manage your family with endless care, patience, and love.",
    "The way you support everyone while raising your children is truly admirable.",
    "Your strength often goes unnoticed, but today this tribute is for you."
  ];

  return (
    <div className="rekha-page page-transition">
      <Link to="/mothers" className="back-link">
        <i className="fa-solid fa-arrow-left"></i> Back to Mothers
      </Link>
      
      <section className="section section--soft">
        <div className="wrap">
          <header className="section__head text-center" data-aos="fade-down">
            <h2 className="hero__title-accent" style={{ display: 'block', fontSize: '3rem' }}>
              Sarika Mami — Strength Wrapped In Love
            </h2>
            <p className="hero__quote" style={{ marginTop: '1rem' }}>
              A foundation of care and patience. ❤️
            </p>
          </header>

          <div className="rekha-quotes-section">
            {quotes.map((quote, idx) => (
              <div 
                key={idx} 
                className="rekha-quote-card"
                data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
                data-aos-delay={idx * 150}
              >
                <i className="fa-solid fa-quote-left quote-icon"></i>
                <p>{quote}</p>
                <i className="fa-solid fa-quote-right quote-icon"></i>
              </div>
            ))}
          </div>

          <div className="rekha-gallery-grid" style={{ gridTemplateColumns: '1fr', maxWidth: '500px', margin: '4rem auto' }}>
            {sarikaPhotos.map((src, idx) => (
              <div 
                key={idx} 
                className="rekha-gallery-item"
                data-aos="zoom-in-up"
                data-aos-delay={idx * 150}
              >
                <img src={src} alt={`Sarika Mami ${idx + 1}`} loading="lazy" />
              </div>
            ))}
          </div>

          <div className="rekha-message-box" data-aos="fade-up" data-aos-duration="1200">
            <h3>Message For You ❤️</h3>
            <p>
              {messageLines.join(" ")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
