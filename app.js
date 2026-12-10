import React from 'react';
import ReactDOM from 'react-dom';

const { useState, useEffect, useRef } = React;

import { initGame } from './data/_game';

import {
  changeDisplayText,
  lightCig,
  endDay,
  setNpcLocation,
  setMusic,
} from './functions/game';

import Header from './modules/Header';
import TextDisplay from './modules/TextDisplay';
import InteractionUI from './modules/InteractionUI';
import InventoryUI from './modules/InventoryUI';
import ChoiceUI from './modules/ChoiceUI';
import ToolsUI from './modules/ToolsUI';
import DossierUI from './modules/DossierUI';
import PhoneUI from './modules/PhoneUI';
import DevUI from './modules/DevUI';
import MusicPlayer from './modules/MusicPlayer';

function App() {
  const [game, setGame] = useState(null);
  const [isGameReady, setIsGameReady] = useState(false);
  const [isUIWarmed, setIsUIWarmed] = useState(false);
  const [loadingError, setLoadingError] = useState('');
  const [showStartMenu, setShowStartMenu] = useState(false);
  const [fadeStage, setFadeStage] = useState('');
  const [cigButtFlying, setCigButtFlying] = useState(false);
  const cigTransitionRef = useRef(false);

  const gameRef = useRef(null);

  // Make the game state accessible to external game functions
  window.getGame = () => gameRef.current;

  window.setGame = (update) => {
    const nextGame =
      typeof update === 'function' ? update(gameRef.current) : update;

    gameRef.current = nextGame;
    setGame(nextGame);
  };

  // Initialize all game data
  useEffect(() => {
    let cancelled = false;

    async function initialize() {
      try {
        setIsGameReady(false);
        setIsUIWarmed(false);
        setLoadingError('');

        const initialGame = await initGame();

        if (cancelled) return;

        gameRef.current = initialGame;
        setGame(initialGame);
        setIsGameReady(true);
      } catch (error) {
        console.error('Game initialization failed:', error);

        if (!cancelled) {
          setLoadingError(
            error && error.message
              ? error.message
              : 'An unknown initialization error occurred.'
          );
        }
      }
    }

    initialize();

    return () => {
      cancelled = true;
    };
  }, []);

  // Warm up the gameplay interface before allowing the player to start
  useEffect(() => {
    if (!isGameReady) return;

    let cancelled = false;
    let frame1;
    let frame2;

    function warmUpUI() {
      if (cancelled) return;

      frame1 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => {
          if (!cancelled) {
            setIsUIWarmed(true);
          }
        });
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(warmUpUI);
    } else {
      warmUpUI();
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame1);
      cancelAnimationFrame(frame2);
    };
  }, [isGameReady]);

  // Update displayed dialogue
  useEffect(() => {
    if (!isGameReady || !game) return;
    if (!game.message || !game.message[game.messageIndex]) return;

    changeDisplayText(game.message[game.messageIndex].text);
  }, [isGameReady, game && game.message, game && game.messageIndex]);

  // Update NPC schedules
  useEffect(() => {
    if (!isGameReady || !game) return;
    if (!game.npcs) return;

    Object.keys(game.npcs).forEach((n) => {
      window.setGame((prev) => ({
        ...prev,
        npcs: {
          ...prev.npcs,
          [n]: {
            ...prev.npcs[n],
            location: npcScheduleLocation(prev.npcs[n]),
          },
        },
      }));
    });
  }, [
    isGameReady,
    game && game.message,
    game && game.dayTime,
    game && game.day,
  ]);

  // Cigarette / day handling
  useEffect(() => {
    if (!isGameReady || !game || !game.player) return;

    if (game.player.currentCig <= 0) {
      if (game.player.cigs > 0) {
        if (cigTransitionRef.current) return;

        cigTransitionRef.current = true;
        setCigButtFlying(true);

        const timeout = setTimeout(() => {
          lightCig(setAshWidth, setLightCount);
          setCigButtFlying(false);
          cigTransitionRef.current = false;
        }, 850);

        return () => clearTimeout(timeout);
      } else {
        endDay();
      }
    }
  }, [isGameReady, game && game.player && game.player.currentCig]);

  // Speaker name handling
  useEffect(() => {
    if (!isGameReady || !game) return;

    let name = '';

    if (game.speaker === 'player') {
      name = 'Dick';
    } else if (game.speaker !== '') {
      const npc = game.npcs[game.speaker];

      if (npc) {
        name = npc.flags.have_met ? npc.name : npc.preName;
      }
    }

    if (game.speakerName !== name) {
      window.setGame((prev) => ({
        ...prev,
        speakerName: name,
      }));
    }
  }, [isGameReady, game && game.speaker, game && game.speakerName]);

  function npcScheduleLocation(npc) {
    const currentGame = window.getGame();

    const today = Object.keys(currentGame.weekDays)[(currentGame.day % 7) - 1];

    return npc.specialLocation !== ''
      ? npc.specialLocation
      : npc.schedule[today][currentGame.dayTime];
  }

  function toggleDevUI() {
    window.setGame((prev) => ({
      ...prev,
      devUIActive: !prev.devUIActive,
    }));
  }

  function handleStart() {
    setFadeStage('fade-to-black');
    setMusic('spooky');
    window.resumeMusic();
  }

  function handleFadeEnd() {
    if (fadeStage === 'fade-to-black') {
      setShowStartMenu(true);
      setFadeStage('fade-from-black');
    } else if (fadeStage === 'fade-from-black') {
      setFadeStage('');
    }
  }

  const transitionOverlay = fadeStage !== '' && (
    <div className={`ScreenFade ${fadeStage}`} onAnimationEnd={handleFadeEnd} />
  );

  const [ashWidth, setAshWidth] = useState(0);
  const [lightCount, setLightCount] = useState(0);

  useEffect(() => {
    if (!game || !game.player) return;

    const currentCig = game.player.currentCig;
    const revealedWidth = 40 - (currentCig / 1440) * 40;

    // Reset ash when a new cigarette is lit
    if (currentCig >= 1440) {
      setAshWidth(0);
      return;
    }

    // 15% chance of ash increasing
    if (Math.random() < 0.5 && revealedWidth > ashWidth + 2) {
      setAshWidth((prev) => {
        const increase = Math.random() * 10 + 1;
        return Math.min(prev + increase, revealedWidth - 2);
      });
    }
  }, [game && game.player && game.player.currentCig]);

  const gameInterface = (
    <div className="app">
      <Header
        ashWidth={ashWidth}
        lightCount={lightCount}
        cigButtFlying={cigButtFlying}
      />
      <TextDisplay />

      <DevUI />
      <InteractionUI />
      <ChoiceUI />
      <ToolsUI />
      <InventoryUI />
      <DossierUI />

      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          filter: 'blur(0.5px)',
          pointerEvents: 'none',
          background:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.2) 0px, rgba(0,0,0,0.2) 1.5px, rgba(0,0,0,0) .51px, rgba(0,0,0,0) 3px)',
        }}
      />

      <button className="DevButton" onClick={toggleDevUI}>
        DEV
      </button>

      <MusicPlayer />
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100dvh' }}>
      {!showStartMenu && (
        <div className="LoadingScreen">
          {loadingError !== '' ? (
            <div>
              <p>FAILED TO INITIALIZE GAME</p>
              <p>{loadingError}</p>
            </div>
          ) : isGameReady && isUIWarmed ? (
            <button onClick={handleStart}>START</button>
          ) : (
            <p>LOADING...</p>
          )}
        </div>
      )}

      {isGameReady && (
        <div
          key="game-interface"
          style={
            showStartMenu
              ? {
                  width: '100%',
                  height: '100%',
                }
              : {
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100dvh',
                  visibility: 'hidden',
                  pointerEvents: 'none',
                }
          }
        >
          {gameInterface}
        </div>
      )}

      {transitionOverlay}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
