import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";

const ushaPhotos = [
  "/images/usha/media__1778401034711.jpg",
  "/images/usha/media__1778401034725.jpg",
];

const quotes = [
  "A mother’s love knows no boundaries.",
  "Your kindness, support, and warmth have always made me feel protected.",
  "You are a mother not just by relation, but by your beautiful heart.",
];

export function UshaPage() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const messageLines = [
    "You have always cared for me like your own child.",
    "Your kindness, support, and warmth have always made me feel protected and loved.",
    "Even while being an amazing mother to your own children, you still found space in your heart for me.",
    "That is what makes you truly special."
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
              Usha Masi — A Mother Beyond Boundaries
            </h2>
            <p className="hero__quote" style={{ marginTop: '1rem' }}>
              For the one who cared for me like her own. ❤️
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

          <div className="rekha-gallery-grid">
            {ushaPhotos.map((src, idx) => (
              <div 
                key={idx} 
                className="rekha-gallery-item"
                data-aos="zoom-in-up"
                data-aos-delay={idx * 150}
              >
                <img src={src} alt={`Usha Masi ${idx + 1}`} loading="lazy" />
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
