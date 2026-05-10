import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";

const rekhaPhotos = [
  "/images/rekha/media__1778400410196.jpg",
  "/images/rekha/media__1778400410280.jpg",
  "/images/rekha/media__1778400410317.jpg",
  "/images/rekha/media__1778400410344.jpg",
];

const quotes = [
  "A mother’s love is the purest form of magic.",
  "You are my strength when I am weak, my light when I feel lost.",
  "Everything good in me exists because of your love.",
];

export function RekhaPage() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const messageLines = [
    "Maa, no words are enough for what you are to me.",
    "Everything good in me exists because of your love and sacrifices.",
    "No matter how old I grow, I will always remain your child who needs your warmth and blessings.",
    "Thank you for loving me endlessly."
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
              Rekha — The Heartbeat of My Life
            </h2>
            <p className="hero__quote" style={{ marginTop: '1rem' }}>
              For my mother, my entire world. ❤️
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
            {rekhaPhotos.map((src, idx) => (
              <div 
                key={idx} 
                className="rekha-gallery-item"
                data-aos="zoom-in-up"
                data-aos-delay={idx * 150}
              >
                <img src={src} alt={`Rekha Mother ${idx + 1}`} loading="lazy" />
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
