import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

const AudioContext = createContext();

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio("/audio/Meri Maa Pyari Maa Ringtone Download Pagalworld - MobCup.Com.Co.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    const handleInteraction = () => {
      if (!hasInteracted && audioRef.current) {
        setHasInteracted(true);
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(e => console.log("Autoplay blocked:", e));
      }
      document.removeEventListener('click', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [hasInteracted]);

  const toggleMute = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const setVolume = (vol) => {
    if (audioRef.current) {
      const steps = 20;
      const stepTime = 1000 / steps;
      const volumeStep = (vol - audioRef.current.volume) / steps;
      
      const fadeInterval = setInterval(() => {
        if (!audioRef.current) {
          clearInterval(fadeInterval);
          return;
        }
        let newVolume = audioRef.current.volume + volumeStep;
        if ((volumeStep > 0 && newVolume >= vol) || (volumeStep < 0 && newVolume <= vol)) {
          newVolume = vol;
          clearInterval(fadeInterval);
        }
        audioRef.current.volume = Math.max(0, Math.min(1, newVolume));
      }, stepTime);
    }
  };

  return (
    <AudioContext.Provider value={{ isPlaying, toggleMute, setVolume }}>
      {children}
      <button 
        onClick={toggleMute} 
        className="floating-music-btn"
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
      >
        <i className={`fa-solid ${isPlaying ? 'fa-volume-high' : 'fa-volume-xmark'}`}></i>
      </button>
    </AudioContext.Provider>
  );
}

export const useGlobalAudio = () => useContext(AudioContext);
