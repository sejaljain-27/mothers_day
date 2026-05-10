import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";

const kantaPhotos = [
  "/images/kanta/media__1778401627896.jpg",
];

const quotes = [
  "A mother’s heart is a patchwork of love.",
  "You handle every responsibility with grace and strength.",
];

export function KantaPage() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const messageLines = [
    "You spread warmth, care, and positivity wherever you go.",
    "Being a mother is never easy, yet you handle every responsibility with grace and strength.",
    "Thank you for being such a wonderful mother and human being."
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
              Kanta Mami — Pure Love and Endless Care
            </h2>
            <p className="hero__quote" style={{ marginTop: '1rem' }}>
              Spreading warmth wherever you go. ❤️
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
            {kantaPhotos.map((src, idx) => (
              <div 
                key={idx} 
                className="rekha-gallery-item"
                data-aos="zoom-in-up"
                data-aos-delay={idx * 150}
              >
                <img src={src} alt={`Kanta Mami ${idx + 1}`} loading="lazy" />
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
