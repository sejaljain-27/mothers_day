import { MotherCard } from "../components/MotherCard";
import { mothers } from "../data/tribute";

export function MothersSection() {
  return (
    <section id="mothers" className="section section--soft mothers">
      <div className="wrap">
        <header className="section__head" data-aos="fade-up">
          <h2>For the hearts who raised me</h2>
          <p className="section__lead">
            Each card carries a universe of gratitude — tap, hover, and feel every word.
          </p>
        </header>
        {mothers.map((m, i) => (
          <MotherCard key={m.id} card={m} index={i} />
        ))}
      </div>
    </section>
  );
}
