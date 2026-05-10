import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { PLACEHOLDER_IMG } from "../data/tribute";

/**
 * Slow Ken Burns drift on each tile so portraits never feel frozen.
 */
export function RekhaAnimatedGallery({ photos }) {
  const rootRef = useRef(null);
  const layersRef = useRef([]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !photos?.length) return undefined;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return undefined;

    const layers = layersRef.current.filter(Boolean);
    const ctx = gsap.context(() => {
      layers.forEach((layer, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.set(layer, {
          scale: 1.05,
          xPercent: -1.5 * dir,
          yPercent: i < 2 ? -1 : 0.8,
          transformOrigin: "50% 50%",
        });
        gsap.to(layer, {
          xPercent: 2.4 * dir,
          yPercent: i < 2 ? 2 : -1.6,
          scale: 1.14,
          duration: 16 + i * 2.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: i * 0.45,
        });
      });

      gsap.fromTo(
        root.querySelectorAll(".rekha-kb__shine"),
        { opacity: 0.12 },
        { opacity: 0.45, duration: 3.8, repeat: -1, yoyo: true, stagger: 0.6, ease: "sine.inOut" }
      );
    }, root);

    return () => ctx.revert();
  }, [photos]);

  return (
    <div ref={rootRef} className="rekha-kb">
      <div className="rekha-kb__border" aria-hidden />
      <div className="rekha-kb__grid">
        {photos.map((p, idx) => (
          <div key={p.src + idx} className="rekha-kb__cell">
            <div className="rekha-kb__shine" aria-hidden />
            <div
              ref={(el) => {
                layersRef.current[idx] = el;
              }}
              className="rekha-kb__layer"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading={idx === 0 ? "eager" : "lazy"}
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER_IMG;
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
