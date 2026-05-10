import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";

const saloniPhotos = [
  "/images/saloni/saloni-1.jpg",
  "/images/saloni/saloni-2.jpg"
];

const quotes = [
  "A sister is both your mirror – and your opposite.",
  "Sisters make the best friends in the world.",
];

export function SaloniPage() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const messageLines = [
    "You were never just an elder sister to me…",
    "In so many moments, you cared for me like a second mother.",
    "The way you always checked on me, supported me, understood me, and stood by my side — those are things I will never forget.",
    "No matter how busy life gets, you still make sure the people you love feel cared for.",
    "That warmth, that patience, and that selfless love is what makes you so special."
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
              Saloni Didi — A Sister and a Second Mother
            </h2>
            <p className="hero__quote" style={{ marginTop: '1rem' }}>
              Your unconditional support and love have shaped so much of my life. ❤️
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

          <div className="rekha-gallery-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', maxWidth: '800px', margin: '4rem auto' }}>
            {saloniPhotos.map((src, idx) => (
              <div 
                key={idx} 
                className="rekha-gallery-item"
                data-aos="zoom-in-up"
                data-aos-delay={idx * 150}
              >
                <img src={src} alt={`Saloni Didi ${idx + 1}`} loading="lazy" />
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
