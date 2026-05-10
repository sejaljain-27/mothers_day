import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";

const aarchiPhotos = [
  "/images/aarchi/media__1778401411869.jpg",
];

const quotes = [
  "A mother’s joy begins when new life is stirring inside.",
  "Watching you become a mother is heartwarming.",
];

export function AarchiPage() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const messageLines = [
    "Watching you become a mother and care for your little baby with so much love is heartwarming.",
    "Your sleepless nights, sacrifices, and constant care show the purest form of love.",
    "You are doing an amazing job, and your child is blessed to have you."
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
              Aarchi Bhabhi — The Glow of New Motherhood
            </h2>
            <p className="hero__quote" style={{ marginTop: '1rem' }}>
              The purest form of love. ❤️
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
            {aarchiPhotos.map((src, idx) => (
              <div 
                key={idx} 
                className="rekha-gallery-item"
                data-aos="zoom-in-up"
                data-aos-delay={idx * 150}
              >
                <img src={src} alt={`Aarchi Bhabhi ${idx + 1}`} loading="lazy" />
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
