import { useCallback, useEffect, useState } from "react";
import { quoteSlides } from "../data/tribute";

const AUTO_MS = 5200;

export function QuotesSlider() {
  const [i, setI] = useState(0);

  const prev = useCallback(() => setI((x) => (x - 1 + quoteSlides.length) % quoteSlides.length), []);
  const next = useCallback(() => setI((x) => (x + 1) % quoteSlides.length), []);

  useEffect(() => {
    const t = window.setInterval(next, AUTO_MS);
    return () => clearInterval(t);
  }, [next]);

  return (
    <section id="quotes" className="section quotes-section">
      <div className="wrap">
        <header className="section__head" data-aos="fade-up">
          <h2>Words That Feel Like Mom</h2>
          <p className="section__lead">Tiny truths, etched in love.</p>
        </header>
        <div className="quotes-slider glass" data-aos="fade-up">
          <div className="quotes-slider__viewport">
            <blockquote className="quotes-slider__quote" key={i}>
              “{quoteSlides[i]}”
            </blockquote>
          </div>
          <div className="quotes-slider__nav">
            <button type="button" className="quotes-slider__arrow" aria-label="Previous quote" onClick={prev}>
              <i className="fa-solid fa-chevron-left" />
            </button>
            <div className="quotes-slider__dots" role="tablist" aria-label="Quotes">
              {quoteSlides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`quotes-slider__dot ${idx === i ? "is-active" : ""}`}
                  aria-label={`Go to quote ${idx + 1}`}
                  aria-selected={idx === i}
                  onClick={() => setI(idx)}
                />
              ))}
            </div>
            <button type="button" className="quotes-slider__arrow" aria-label="Next quote" onClick={next}>
              <i className="fa-solid fa-chevron-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
