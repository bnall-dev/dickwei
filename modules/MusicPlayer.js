import React from 'react';
import ReactDOM from 'react-dom';

const { useEffect, useRef } = React;

function MusicPlayer() {
  const audioRef = useRef(null);
  const fadeIntervalRef = useRef(null);
  const pausedByUserRef = useRef(false);
  const currentTrackRef = useRef(null);

  const music = window.getGame().music;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const clearFade = () => {
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
        fadeIntervalRef.current = null;
      }
    };

    const fadeTo = (target, callback, speed = 0.05) => {
      clearFade();

      if (Math.abs(audio.volume - target) < 0.01) {
        audio.volume = target;
        if (callback) callback();
        return;
      }

      fadeIntervalRef.current = setInterval(() => {
        if (audio.volume < target) {
          audio.volume = Math.min(target, audio.volume + speed);
        } else if (audio.volume > target) {
          audio.volume = Math.max(target, audio.volume - speed);
        }

        if (Math.abs(audio.volume - target) < 0.01) {
          audio.volume = target;
          clearFade();
          if (callback) callback();
        }
      }, 100);
    };

    const fadeIn = () => {
      fadeTo(0.5);
    };

    const fadeOut = (callback) => {
      fadeTo(0, callback);
    };

    const playMusic = () => {
      audio
        .play()
        .then(fadeIn)
        .catch((err) => {
          console.log('Music playback prevented:', err);
        });
    };

    // Pause music with fade-out
    window.pauseMusic = () => {
      if (audio.paused || pausedByUserRef.current) return;

      pausedByUserRef.current = true;

      fadeOut(() => {
        audio.pause();
      });
    };

    // Resume music with fade-in
    window.resumeMusic = () => {
      if (!pausedByUserRef.current || !audio.src) return;

      pausedByUserRef.current = false;
      audio.volume = 0;
      playMusic();
    };

    // Toggle pause/resume
    window.toggleMusic = () => {
      if (pausedByUserRef.current) {
        window.resumeMusic();
      } else {
        window.pauseMusic();
      }
    };

    // Handle track changes
    const track = music ? `../music/${music}.wav` : null;

    if (track !== currentTrackRef.current) {
      const firstTrack = currentTrackRef.current === null;
      currentTrackRef.current = track;

      const changeTrack = () => {
        audio.pause();

        if (track) {
          audio.src = track;
          audio.currentTime = 0;
          audio.volume = 0;

          if (!pausedByUserRef.current) {
            playMusic();
          }
        } else {
          audio.removeAttribute('src');
        }
      };

      window.restartMusic = () => {
        if (!audio.src) return;

        audio.currentTime = 0;

        if (audio.paused && !pausedByUserRef.current) {
          playMusic();
        }
      };

      if (firstTrack || audio.paused || audio.volume === 0) {
        changeTrack();
      } else {
        fadeOut(changeTrack);
      }
    }

    return () => {
      clearFade();
    };
  }, [music]);

  return <audio ref={audioRef} loop />;
}

export default MusicPlayer;
