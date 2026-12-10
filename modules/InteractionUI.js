import React from 'react';
import ReactDOM from 'react-dom';

const { useState, useEffect, useRef } = React;

import { passTime, handleInteraction } from '../functions/game';

function ScrollColumn({ listClass, children, itemCount }) {
  const listRef = useRef(null);
  
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  
  function updateScroll() {
    const el = listRef.current;
    
    if (!el) return;
    
    const start = el.scrollTop <= 1;
    
    const end =
      el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    
    setAtStart((prev) => (prev === start ? prev : start));
    setAtEnd((prev) => (prev === end ? prev : end));
  }
  
  useEffect(() => {
    const el = listRef.current;
    
    if (!el) return;
    
    updateScroll();
    
    const resizeObserver = new ResizeObserver(updateScroll);
    resizeObserver.observe(el);
    
    const mutationObserver = new MutationObserver(updateScroll);
    mutationObserver.observe(el, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    
    window.addEventListener('resize', updateScroll);
    
    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('resize', updateScroll);
    };
  }, [itemCount]);
  
  return (
    <div className="InteractionColumn">

      <div
        className={`ScrollArrow ${!atStart ? 'visible' : ''}`}
      >
        ▲
      </div>

      <ul
        ref={listRef}
        className={`InteractionList ${listClass}`}
        onScroll={updateScroll}
      >
        {children}
      </ul>

      <div
        className={`ScrollArrow ${!atEnd ? 'visible' : ''}`}
      >
        ▼
      </div>

    </div>
  );
}

function InteractionUI() {
  
  const game = window.getGame();
  
  const location = game.locations[game.player.location];
  
  const subLocations = location.subLocations.map(
    (loc) => game.locations[loc]
  );
  
  const objects = Object.values(game.objects).filter(
    (obj) => obj.location == game.player.location
  );
  
  const npcs = Object.values(game.npcs).filter(
    (npc) => npc.location == game.player.location
  );
  
  function ObjectButtons() {
    return objects.map((obj, i) => {
      return (
        <li key={i}>
          <button
            className="ObjectButton"
            onClick={() => handleInteraction(obj)}
          >
            {obj.name}
          </button>
        </li>
      );
    });
  }
  
  function NpcButtons() {
    return npcs.map((npc, i) => {
      return (
        <li key={i}>
          <button
            className="NpcButton"
            onClick={() => handleInteraction(npc)}
          >
            {npc.flags && npc.flags.have_met
              ? npc.name
              : npc.preName}
          </button>
        </li>
      );
    });
  }
  
  function SubLocationButtons() {
    return subLocations.map((loc, i) => {
      return (
        <li key={i}>
          <button
            className="LocationButton"
            onClick={() => {
              handleInteraction(loc);
              setLocationIndex(0);
              setNpcIndex(0);
              setObjectIndex(0);
            }}
          >
            {loc.name}
          </button>
        </li>
      );
    });
  }
  
  return (
    <div
      className={`InteractionWrapper ${
        game.interactionUIActive ? 'active' : ''
      }`}
    >
      <div className="InteractionUI">

        <ScrollColumn
          listClass="NpcList"
          itemCount={npcs.length}
        >
          {NpcButtons()}
        </ScrollColumn>

        <ScrollColumn
          listClass="ObjectList"
          itemCount={objects.length}
        >
          {ObjectButtons()}
        </ScrollColumn>

        <ScrollColumn
          listClass="LocationList"
          itemCount={subLocations.length}
        >
          {SubLocationButtons()}
        </ScrollColumn>

      </div>
    </div>
  );
}

export default InteractionUI;