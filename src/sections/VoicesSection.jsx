import { AudioPlayerCard } from "../components/AudioPlayerCard";
import { voiceTracks } from "../data/tribute";

export function VoicesSection() {
  return (
    <section id="voices" className="section voices-section section--cream">
      <div className="wrap">
        <header className="section__head" data-aos="fade-up">
          <h2>Voice &amp; Music</h2>
          <p className="section__lead">Some feelings are better spoken than written.</p>
          <p className="voices__hint">
            Replace <code>public/media/voice-*.mp3</code> files with your recordings when ready.
          </p>
        </header>
        <div className="voices__grid">
          {voiceTracks.map((v, i) => (
            <AudioPlayerCard key={v.title} title={v.title} src={v.src} delay={Math.min(i * 60, 180)} />
          ))}
        </div>
      </div>
    </section>
  );
}
