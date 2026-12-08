import React from 'react';
import ReactDOM from 'react-dom';

const { useEffect, useRef } = React;

function MusicPlayer() {
  const audioRef = useRef(null);
  const music = window.getGame().music;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let fadeInterval;

    const fadeOut = () => {
      fadeInterval = setInterval(() => {
        if (audio.volume > 0.05) {
          audio.volume = Math.max(0, audio.volume - 0.05);
        } else {
          clearInterval(fadeInterval);
          audio.pause();
          audio.volume = 0;

          if (music) {
            audio.src = `../music/${music}.wav`;

            audio
              .play()
              .then(fadeIn)
              .catch((err) => {
                console.log('Music playback prevented:', err);
              });
          }
        }
      }, 100);
    };

    const fadeIn = () => {
      fadeInterval = setInterval(() => {
        if (audio.volume < 0.45) {
          audio.volume = Math.min(0.5, audio.volume + 0.05);
        } else {
          clearInterval(fadeInterval);
        }
      }, 50);
    };

    // No music selected: fade out and stop
    if (!music) {
      fadeOut();
    }
    // First track: start and fade in
    else if (!audio.src || (audio.paused && !audio.currentTime)) {
      audio.src = `../music/${music}.wav`;
      audio.volume = 0;
      audio
        .play()
        .then(fadeIn)
        .catch((err) => {
          console.log('Music playback prevented:', err);
        });
    }
    // Different track: fade out, switch, fade in
    else {
      fadeOut();
    }

    return () => clearInterval(fadeInterval);
  }, [music]);

  return <audio ref={audioRef} loop />;
}

export default MusicPlayer;
