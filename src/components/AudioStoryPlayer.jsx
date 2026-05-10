import React, { useState, useEffect, useRef } from 'react';
import { useGlobalAudio } from '../contexts/AudioContext';

export function AudioStoryPlayer({ textToSpeak, onBoundary, onPlayStateChange }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const synthRef = useRef(window.speechSynthesis);
  const utteranceRef = useRef(null);
  const { setVolume } = useGlobalAudio();

  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
      setVolume(0.5); // restore global volume on unmount
    };
  }, [setVolume]);

  const playStory = () => {
    if (!synthRef.current) return;

    if (isPlaying) {
      // Stop playing
      synthRef.current.cancel();
      setVolume(0.5); // restore global volume
      setIsPlaying(false);
      if (onPlayStateChange) onPlayStateChange(false);
      if (onBoundary) onBoundary(-1); // Reset highlight
      return;
    }

    // Start playing
    setIsPlaying(true);
    if (onPlayStateChange) onPlayStateChange(true);

    // Lower background music
    setVolume(0.15);

    // Stop any ongoing speech
    synthRef.current.cancel();

    // Prepare speech
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utteranceRef.current = utterance;
    
    // Configure voice (English)
    utterance.lang = 'en-US';
    utterance.rate = 0.85; // Slow, emotional pacing
    utterance.pitch = 1.1;

    // Try to find a good English female voice
    const voices = synthRef.current.getVoices();
    const femaleNames = ['female', 'samantha', 'victoria', 'karen', 'moira', 'tessa'];
    const englishVoice = voices.find(v => 
      v.lang.includes('en') && femaleNames.some(name => v.name.toLowerCase().includes(name))
    ) || voices.find(v => v.lang.includes('en'));
    
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    // Handle text highlighting via boundaries
    utterance.onboundary = (event) => {
      if (event.name === 'word' || event.name === 'sentence') {
        if (onBoundary) onBoundary(event.charIndex);
      }
    };

    utterance.onend = () => {
      setIsPlaying(false);
      if (onPlayStateChange) onPlayStateChange(false);
      if (onBoundary) onBoundary(-1);
      setVolume(0.5); // restore global volume
    };

    synthRef.current.speak(utterance);
  };

  // Ensure voices are loaded (especially on Chrome)
  useEffect(() => {
    const loadVoices = () => {
      synthRef.current.getVoices();
    };
    loadVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  return (
    <div className="audio-story-container">
      <button 
        className={`play-story-btn ${isPlaying ? 'playing' : ''}`}
        onClick={playStory}
      >
        <span className="btn-icon">
          {isPlaying ? <i className="fa-solid fa-stop"></i> : <i className="fa-solid fa-play"></i>}
        </span>
        <span className="btn-text">{isPlaying ? 'Stop Message' : 'Play Message ❤️'}</span>
        
        {isPlaying && (
          <div className="waveform">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        )}
      </button>
    </div>
  );
}
