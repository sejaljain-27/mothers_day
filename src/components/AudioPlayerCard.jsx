import { useEffect, useRef, useState } from "react";

function format(t) {
  if (!Number.isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function AudioPlayerCard({ title, src, delay = 0 }) {
  const audioRef = useRef(null);
  const rafRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  function loopTime() {
    const a = audioRef.current;
    if (!a) return;
    setCurrent(a.currentTime);
    rafRef.current = requestAnimationFrame(loopTime);
  }

  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
      cancelAnimationFrame(rafRef.current);
    } else {
      a.play().catch(() => {});
      setPlaying(true);
      loopTime();
    }
  }

  function onScrub(e) {
    const a = audioRef.current;
    if (!a || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left, 0), rect.width);
    a.currentTime = (x / rect.width) * duration;
    setCurrent(a.currentTime);
  }

  return (
    <div className="audio-card glass" data-aos="fade-up" data-aos-delay={delay}>
      <h3>{title}</h3>
      <div className="player">
        <button
          type="button"
          className={`player__btn ${playing ? "player__btn--pause" : ""}`}
          aria-label={playing ? `Pause ${title}` : `Play ${title}`}
          onClick={toggle}
        >
          <i className={`fa-solid ${playing ? "fa-pause" : "fa-play"}`} />
        </button>
        <button
          type="button"
          className="player__bar"
          aria-label={`Seek ${title}`}
          onClick={onScrub}
        >
          <span
            className="player__progress"
            style={{ width: `${duration ? (current / duration) * 100 : 0}%` }}
          />
        </button>
        <span className="player__time">
          {format(current)} / {format(duration)}
        </span>
        <audio
          ref={audioRef}
          preload="metadata"
          src={src}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onEnded={() => {
            setPlaying(false);
            setCurrent(0);
            cancelAnimationFrame(rafRef.current);
          }}
        />
      </div>
    </div>
  );
}
