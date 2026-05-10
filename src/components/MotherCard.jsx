import { useState } from "react";
import { PLACEHOLDER_IMG } from "../data/tribute";
import { RekhaAnimatedGallery } from "./RekhaAnimatedGallery";

export function MotherCard({ card, index }) {
  const [src, setSrc] = useState(card.image);
  const altClass = index % 2 === 1 ? "glow-card--alt" : "";
  const hasCollage = Array.isArray(card.photos) && card.photos.length > 0;

  return (
    <article
      className={`mother-card glow-card ${altClass}`}
      data-aos="fade-up"
      data-aos-delay={Math.min(index * 40, 120)}
    >
      <div className="mother-card__hearts" aria-hidden />
      <div className={`mother-card__inner ${card.reverse ? "mother-card__inner--reverse" : ""}`}>
        <figure className={`mother-card__photo ${hasCollage ? "mother-card__photo--collage" : ""}`}>
          {hasCollage ? (
            <RekhaAnimatedGallery photos={card.photos} />
          ) : (
            <img
              src={src}
              alt={card.alt}
              loading="lazy"
              width={560}
              height={640}
              onError={() => setSrc(PLACEHOLDER_IMG)}
            />
          )}
        </figure>
        <div className="mother-card__body">
          <span className="mother-card__label">{card.label}</span>
          <h3>
            {card.title} {card.heart ? <span className="heart-inline">❤️</span> : null}
          </h3>
          <div className="mother-card__divider" />
          <p>{card.message}</p>
        </div>
      </div>
    </article>
  );
}
