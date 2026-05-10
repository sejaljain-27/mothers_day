import { useState } from "react";

const links = [
  { href: "#hero", label: "Intro" },
  { href: "#mothers", label: "Tribute" },
  { href: "#nani", label: "Nani" },
  { href: "#gallery", label: "Memories" },
  { href: "#voices", label: "Voices" },
  { href: "#quotes", label: "Quotes" },
  { href: "#thankyou", label: "Thank You" },
];

export function Navbar({ theme, onToggleTheme, muted, onToggleMute }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav glass">
      <a href="#hero" className="nav__brand" onClick={() => setMenuOpen(false)}>
        <span className="nav__brand-icon">
          <i className="fa-solid fa-sparkles" />
        </span>
        <span className="nav__brand-text">Mother&apos;s Day</span>
      </a>
      <button
        type="button"
        className={`nav__toggle ${menuOpen ? "nav__toggle--open" : ""}`}
        aria-expanded={menuOpen}
        aria-controls="navMenu"
        aria-label="Menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>
      <ul id="navMenu" className={`nav__menu ${menuOpen ? "nav__menu--open" : ""}`}>
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav__actions">
        <button
          type="button"
          className="icon-btn"
          aria-label={theme === "light" ? "Dark theme" : "Light theme"}
          title="Theme"
          onClick={onToggleTheme}
        >
          <i className="fa-solid fa-moon theme-icon-dark" />
          <i className="fa-solid fa-sun theme-icon-light" />
        </button>
        <button
          type="button"
          className={`icon-btn mute-btn ${muted ? "mute-btn--muted" : ""}`}
          aria-pressed={muted}
          aria-label={muted ? "Unmute music" : "Mute music"}
          title="Sound"
          onClick={onToggleMute}
        >
          <i className="fa-solid fa-volume-xmark mute-off" />
          <i className="fa-solid fa-volume-high mute-on" />
        </button>
      </div>
    </nav>
  );
}
