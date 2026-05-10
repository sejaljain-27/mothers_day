import { Carousel } from "../components/Carousel";

export function MothersPage() {
  return (
    <div className="ice-theme page-transition">
      <div className="ice-particles"></div>
      <section className="section mothers-page">
        <div className="wrap text-center">
          <header className="section__head" data-aos="fade-down">
            <h2 className="ice-title">The Strongest Women In My Life</h2>
            <p className="ice-subtitle">Hover to reveal the magic. Click to read their story.</p>
          </header>
          
          <Carousel />
        </div>
      </section>
    </div>
  );
}
