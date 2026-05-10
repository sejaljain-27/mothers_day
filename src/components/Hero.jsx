import { useEffect, useState } from "react";
import { typedSubLines } from "../data/tribute";

export function Hero({ blob1Ref, blob2Ref, onEnter }) {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let cancelled = false;
    let lineIdx = 0;
    let charIdx = 0;
    let timeout;

    function runLine() {
      if (cancelled) return;
      const text = typedSubLines[lineIdx % typedSubLines.length];
      if (charIdx < text.length) {
        charIdx += 1;
        setTyped(text.slice(0, charIdx));
        timeout = window.setTimeout(runLine, 42);
      } else {
        timeout = window.setTimeout(() => {
          lineIdx += 1;
          charIdx = 0;
          setTyped("");
          runLine();
        }, 2400);
      }
    }

    runLine();
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <section id="hero" className="hero section parallax-root">
      <div ref={blob1Ref} className="hero__bg hero__blob hero__blob--1" />
      <div ref={blob2Ref} className="hero__bg hero__blob hero__blob--2" />
      <div className="hero__bg hero__gradient" />

      <div className="hero__content wrap">
        <p className="hero__eyebrow" data-aos="fade-down">
          <i className="fa-solid fa-heart-pulse" /> May 2026 • With love
        </p>
        <h1 className="hero__title">
          <span className="hero__title-line">Happy Mother&apos;s Day ❤️</span>
          <span className="hero__title-accent">To The Strongest Women In My Life</span>
        </h1>
        <p className="hero__quote">
          Some superheroes don’t wear capes…
          <br />
          They are called Mothers <span className="heart-inline">❤️</span>
        </p>
        <p className="hero__sub typed-sub" aria-live="polite">
          {typed}
          <span className="typed-caret" aria-hidden />
        </p>
        <button type="button" className="btn btn-primary btn-glow hero__cta" onClick={onEnter}>
          <span>Enter the Love</span>
          <i className="fa-solid fa-arrow-down-long" />
        </button>
      </div>
      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <span className="scroll-line" />
      </div>
    </section>
  );
}
