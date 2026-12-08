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
  const [loadingError, setLoadingError] = useState('');
  const [showStartMenu, setShowStartMenu] = useState(false);
  const [loadingScreenFading, setLoadingScreenFading] = useState(false);
  const [loadingScreenVisible, setLoadingScreenVisible] = useState(true);
  const [transitionStarted, setTransitionStarted] = useState(false);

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
        lightCig();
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

  // Fade to black, then reveal the start game screen
  function startGame() {
    if (transitionStarted) return;

    setTransitionStarted(true);
    setLoadingScreenFading(true);

    // Wait for the loading screen to fade completely to black
    setTimeout(() => {
      setShowStartMenu(true);
      setMusic('spooky');

      // Keep the black screen over the game, then fade it away
      setTimeout(() => {
        setLoadingScreenVisible(false);
      }, 100);
    }, 1500);
  }

  // Main game interface
  return (
    <div>
      {showStartMenu && game && (
        <div className="app">
          <Header />
          <TextDisplay />

          <InteractionUI />
          <ToolsUI />
          <InventoryUI />
          <DossierUI />
          <ChoiceUI />

          {game.phoneUIActive && <PhoneUI />}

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

          <DevUI />

          <button className="DevButton" onClick={toggleDevUI}>
            DEV
          </button>

          <MusicPlayer />
        </div>
      )}

      {loadingScreenVisible && (
        <div
          className={'LoadingScreen' + (loadingScreenFading ? ' fade-out' : '')}
        >
          {!showStartMenu &&
            (loadingError !== '' ? (
              <div>
                <p>FAILED TO INITIALIZE GAME</p>
                <p>{loadingError}</p>
              </div>
            ) : isGameReady ? (
              <button onClick={startGame} disabled={transitionStarted}>
                START
              </button>
            ) : (
              <p>LOADING...</p>
            ))}
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
