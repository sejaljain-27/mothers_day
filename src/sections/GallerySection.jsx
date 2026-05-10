import { useState } from "react";
import { PLACEHOLDER_IMG, galleryItems } from "../data/tribute";

export function GallerySection({ onOpen }) {
  return (
    <section id="gallery" className="section gallery-section">
      <div className="wrap">
        <header className="section__head" data-aos="fade-up">
          <h2>Memory Gallery</h2>
          <p className="gallery__subtitle">
            Every picture holds a thousand emotions <span className="heart-inline">❤️</span>
          </p>
        </header>
        <div className="gallery masonry" data-aos="fade-up">
          {galleryItems.map((item, i) => (
            <GalleryTile key={item.src} item={item} index={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryTile({ item, index, onOpen }) {
  const [src, setSrc] = useState(item.src);
  return (
    <button
      type="button"
      className="gallery__item masonry__item"
      data-aos="zoom-in"
      data-aos-delay={Math.min(index * 80, 240)}
      onClick={() =>
        onOpen({
          src,
          caption: item.caption,
          alt: item.alt,
        })
      }
    >
      <img
        src={src}
        alt={item.alt}
        loading="lazy"
        width={600}
        height={750}
        onError={() => setSrc(PLACEHOLDER_IMG)}
      />
      <span className="gallery__zoom">
        <i className="fa-solid fa-expand" />
      </span>
    </button>
  );
}
