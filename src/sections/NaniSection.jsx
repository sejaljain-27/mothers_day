import { NaniStarsCanvas } from "../components/NaniStarsCanvas";

export function NaniSection({ sectionRef, washRef }) {
  return (
    <section id="nani" className="section nani-section parallax-root" ref={sectionRef}>
      <NaniStarsCanvas />
      <div className="nani__golden-wash" ref={washRef} />
      <div className="nani__bell nani-parallax" aria-hidden>
        <i className="fa-solid fa-bell" />
      </div>

      <div className="wrap nani__wrap">
        <header className="nani__header" data-aos="zoom-in">
          <p className="nani__ribbon">
            <i className="fa-solid fa-hands-praying" /> Blessings &amp; remembrance
          </p>
          <h2 className="nani__title">
            Nani <span className="heart-inline">❤️</span>
          </h2>
          <p className="nani__tagline">
            Ek Maa ka pyaar…
            <br />
            jo ab duaon mein badal gaya
          </p>
        </header>

        <div className="nani__grid glass nani-panel" data-aos="fade-up">
          <div className="nani__message prose">
            <p>Kuch mothers sirf apne bachcho ko nahi… poori generations ko values deti hain.</p>
            <p>
              Aapne sirf ek family raise nahi ki… aapne sanskaar diye, strength di, aur itna pyaar diya
              ki uski warmth aaj bhi poori family mein feel hoti hai.
            </p>
            <p>Aaj aap spiritual path par ho… lekin ek Maa ka pyaar kabhi kam nahi hota.</p>
            <p>Woh care, woh sacrifices, woh prayers, woh upbringing — unhone hi itne beautiful log banaye.</p>
            <p className="nani__closer">
              Aap sirf meri Nani nahi… iss family ki roots ho <span className="heart-inline">❤️</span>
            </p>
          </div>
          <aside className="nani__quotes glass-inner">
            <blockquote className="nani-quote">
              “Maa ka roop badal sakta hai… lekin uski dua kabhi saath chhodkar nahi jaati{" "}
              <span className="heart-inline">❤️</span>”
            </blockquote>
            <blockquote className="nani-quote nani-quote--secondary">
              “Jin haathon ne bachche sambhale… aaj woh haath duaon mein jude hain{" "}
              <span className="heart-inline">❤️</span>”
            </blockquote>
            <p className="nani__audio-hint">
              <i className="fa-solid fa-headphones-simple" /> Add calm instrumental + soft bells under{" "}
              <code>public/media/nani-ambient.mp3</code>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
