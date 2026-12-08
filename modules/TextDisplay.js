import React from 'react';
import { endScene } from '../../functions/game';

const { useState, useEffect, useRef } = React;

function TextDisplay() {
  const game = window.getGame();

  // Dialogue animation state
  const [displayedMessage, setDisplayedMessage] = useState(() => ({
    displayText: game.displayText,
    speakerName: game.speakerName,
    speaker: game.speaker,
  }));

  const [transition, setTransition] = useState('');
  const textTimeoutRef = useRef(null);

  // Typewriter state
  const [typedText, setTypedText] = useState(game.displayText || '');
  const typingTimeoutRef = useRef(null);
  const typingIndexRef = useRef(0);
  const isTypingRef = useRef(false);

  // NPC image animation state
  const [displayedNpcImage, setDisplayedNpcImage] = useState(game.npcImage);
  const [npcTransition, setNpcTransition] = useState('');
  const npcTimeoutRef = useRef(null);

  // Background pixelation state
  const backgroundCanvasRef = useRef(null);
  const currentBackgroundRef = useRef(null);
  const backgroundFrameRef = useRef(null);

  // Dialogue transition
  useEffect(() => {
    const nextMessage = {
      displayText: game.displayText,
      speakerName: game.speakerName,
      speaker: game.speaker,
    };

    if (
      nextMessage.displayText === displayedMessage.displayText &&
      nextMessage.speakerName === displayedMessage.speakerName &&
      nextMessage.speaker === displayedMessage.speaker
    ) {
      return;
    }

    setTransition('TextExit');

    textTimeoutRef.current = setTimeout(() => {
      setDisplayedMessage(nextMessage);
      setTransition('TextEnter');

      textTimeoutRef.current = setTimeout(() => {
        setTransition('');
      }, 400);
    }, 400);

    return () => clearTimeout(textTimeoutRef.current);
  }, [game.displayText, game.speakerName, game.speaker]);

  // Typewriter effect
  useEffect(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    const text = displayedMessage.displayText || '';

    typingIndexRef.current = 0;
    isTypingRef.current = text.length > 0;
    setTypedText('');

    function typeNextCharacter() {
      if (typingIndexRef.current >= text.length) {
        isTypingRef.current = false;
        setTypedText(text);
        return;
      }

      typingIndexRef.current++;

      setTypedText(text.substring(0, typingIndexRef.current));

      if (typingIndexRef.current < text.length) {
        typingTimeoutRef.current = setTimeout(typeNextCharacter, 25);
      } else {
        isTypingRef.current = false;
      }
    }

    if (text.length > 0) {
      typingTimeoutRef.current = setTimeout(typeNextCharacter, 25);
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [displayedMessage.displayText]);

  // NPC image transition
  useEffect(() => {
    const nextNpcImage = game.npcImage;

    if (nextNpcImage === displayedNpcImage) {
      return;
    }

    if (displayedNpcImage === '') {
      setDisplayedNpcImage(nextNpcImage);
      setNpcTransition(nextNpcImage !== '' ? 'NpcEnter' : '');

      npcTimeoutRef.current = setTimeout(() => {
        setNpcTransition('');
      }, 400);

      return () => clearTimeout(npcTimeoutRef.current);
    }

    setNpcTransition('NpcExit');

    npcTimeoutRef.current = setTimeout(() => {
      setDisplayedNpcImage(nextNpcImage);

      if (nextNpcImage !== '') {
        setNpcTransition('NpcEnter');

        npcTimeoutRef.current = setTimeout(() => {
          setNpcTransition('');
        }, 400);
      } else {
        setNpcTransition('');
      }
    }, 400);

    return () => clearTimeout(npcTimeoutRef.current);
  }, [game.npcImage]);

  // Draw an image at a particular pixel resolution
  function drawPixelated(image, blockSize) {
    const canvas = backgroundCanvasRef.current;
    if (!canvas || !image) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    canvas.width = width;
    canvas.height = height;

    const lowWidth = Math.max(1, Math.ceil(width / blockSize));
    const lowHeight = Math.max(1, Math.ceil(height / blockSize));

    const lowCanvas = document.createElement('canvas');
    lowCanvas.width = lowWidth;
    lowCanvas.height = lowHeight;

    const lowCtx = lowCanvas.getContext('2d');

    // Crop image to cover the canvas
    const scale = Math.max(lowWidth / image.width, lowHeight / image.height);

    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;

    const offsetX = (lowWidth - drawWidth) / 2;
    const offsetY = (lowHeight - drawHeight) / 2;

    lowCtx.imageSmoothingEnabled = true;

    lowCtx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);

    // Stretch low-resolution image back to full size
    ctx.clearRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(lowCanvas, 0, 0, width, height);
  }

  // Background image transition
  useEffect(() => {
    const nextBackground = game.backgroundImage;

    if (
      currentBackgroundRef.current &&
      currentBackgroundRef.current.name === nextBackground
    ) {
      return;
    }

    const nextImage = new Image();

    nextImage.src = `./images/${nextBackground}.jpeg`;

    nextImage.onload = () => {
      const previousImage = currentBackgroundRef.current
        ? currentBackgroundRef.current.image
        : null;

      // First background: display immediately
      if (!previousImage) {
        currentBackgroundRef.current = {
          name: nextBackground,
          image: nextImage,
        };

        drawPixelated(nextImage, 1);
        return;
      }

      const duration = 800;
      const maxPixelSize = 32;
      const startTime = performance.now();

      const animate = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);

        let imageToDraw;
        let pixelSize;

        if (progress < 0.5) {
          const amount = progress / 0.5;

          imageToDraw = previousImage;
          pixelSize = 1 + amount * (maxPixelSize - 1);
        } else {
          const amount = (progress - 0.5) / 0.5;

          imageToDraw = nextImage;
          pixelSize = maxPixelSize - amount * (maxPixelSize - 1);
        }

        drawPixelated(imageToDraw, pixelSize);

        if (progress < 1) {
          backgroundFrameRef.current = requestAnimationFrame(animate);
        } else {
          currentBackgroundRef.current = {
            name: nextBackground,
            image: nextImage,
          };

          drawPixelated(nextImage, 1);
        }
      };

      backgroundFrameRef.current = requestAnimationFrame(animate);
    };

    return () => {
      if (backgroundFrameRef.current) {
        cancelAnimationFrame(backgroundFrameRef.current);
      }
    };
  }, [game.backgroundImage]);

  // Message helpers
  function messageIsContinued() {
    const currentGame = window.getGame();

    return (
      currentGame.message &&
      currentGame.messageIndex < currentGame.message.length - 1
    );
  }

  function messageLineHasFunction() {
    const currentGame = window.getGame();
    const message = currentGame.message[currentGame.messageIndex];

    return message && typeof message.func === 'function';
  }

  function handleMessageLineFunction() {
    const currentGame = window.getGame();
    const message = currentGame.message[currentGame.messageIndex];

    if (message && typeof message.func === 'function') {
      message.func();
    }
  }

  function goToNextLine() {
    window.setGame((prev) => ({
      ...prev,
      messageIndex: prev.messageIndex + 1,
    }));
  }

  // Continue button
  function handleContinueButton() {
    if (isTypingRef.current) {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      typingIndexRef.current = displayedMessage.displayText.length;
      setTypedText(displayedMessage.displayText);
      isTypingRef.current = false;
      return;
    }

    const currentGame = window.getGame();

    if (
      !currentGame.message ||
      !currentGame.message[currentGame.messageIndex]
    ) {
      endScene();
      return;
    }

    const currentMessage = currentGame.message[currentGame.messageIndex];
    const hasFunction = typeof currentMessage.func === 'function';
    const hasNextLine =
      currentGame.messageIndex < currentGame.message.length - 1;

    if (hasNextLine) {
      if (hasFunction) {
        currentMessage.func();
      }

      window.setGame((prev) => ({
        ...prev,
        messageIndex: prev.messageIndex + 1,
      }));
    } else {
      // End the scene first, then execute the final message callback.
      endScene();

      if (hasFunction) {
        currentMessage.func();
      }
    }
  }

  return (
    <div>
      <div className="TextDisplay">
        <canvas ref={backgroundCanvasRef} className="DisplayImg" />

        {displayedNpcImage !== '' && (
          <img
            className={`NpcImg ${npcTransition}`}
            src={`./images/npc/${displayedNpcImage}.png`}
          />
        )}

        <div className={`TextContent ${transition}`}>
          <p
            style={{
              display: displayedMessage.speaker !== '' ? 'block' : 'none',
            }}
          >
            {displayedMessage.speakerName}
          </p>

          <p>{typedText}</p>
        </div>
      </div>

      <div
        className={`ContinueWrapper ${
          window.getGame().messageActive ? 'active' : ''
        }`}
      >
        <div className="continueDiv">
          <button onClick={handleContinueButton}>Continue</button>
        </div>
      </div>
    </div>
  );
}

export default TextDisplay;
