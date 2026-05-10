import { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";

const dikshaPhotos = [
  "/images/diksha/media__1778401233832.jpg",
];

const quotes = [
  "Motherhood is the greatest thing and the hardest thing.",
  "You make motherhood look powerful and beautiful.",
];

export function DikshaPage() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  const messageLines = [
    "Seeing you care for your little child with so much patience and love is truly inspiring.",
    "You are balancing life, responsibilities, and motherhood so beautifully.",
    "Your child is lucky to have such a strong and loving mother.",
    "You make motherhood look powerful and beautiful."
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
              Diksha Didi — A Beautiful Mother and Inspiration
            </h2>
            <p className="hero__quote" style={{ marginTop: '1rem' }}>
              Balancing life and motherhood with such grace. ❤️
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
            {dikshaPhotos.map((src, idx) => (
              <div 
                key={idx} 
                className="rekha-gallery-item"
                data-aos="zoom-in-up"
                data-aos-delay={idx * 150}
              >
                <img src={src} alt={`Diksha Didi ${idx + 1}`} loading="lazy" />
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
