import { useEffect } from "react";

export function Lightbox({ open, item, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || !item) return null;

  return (
    <div
      className="lightbox lightbox--open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightboxCaption"
    >
      <button type="button" className="lightbox__backdrop" aria-label="Close" onClick={onClose} />
      <button type="button" className="lightbox__close" aria-label="Close" onClick={onClose}>
        <i className="fa-solid fa-xmark" />
      </button>
      <figure className="lightbox__figure">
        <img id="lightboxImg" src={item.src} alt={item.alt || ""} />
        <figcaption id="lightboxCaption">{item.caption}</figcaption>
      </figure>
    </div>
  );
}
