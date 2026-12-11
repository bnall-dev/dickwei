import React from 'react';

const { useState, useEffect } = React;

function Header({ ashWidth, lightCount, cigButtFlying }) {
  const [ashfallCount, setAshfallCount] = useState(0);
  const currentCig = window.getGame().player.currentCig;
  const previousCig = React.useRef(currentCig);

  const isRefilling = currentCig > previousCig.current;

  previousCig.current = currentCig;

  useEffect(() => {
    setAshfallCount((prev) => prev + 1);
  }, [ashWidth]);

  const dayOfWeek = Object.values(window.getGame().weekDays).find(
    (d) => d.day == window.getGame().day % 7
  ).abbrev;

  const cigStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '5px',
    height: '5px',
    width: '60px',
    display: 'flex',
    justifyContent: 'flex-end',
    backgroundColor: 'dimgrey',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='20' viewBox='0 0 12 20'%3E%3Cpath d='M1 -8 Q11 10 1 28 L7 28 Q17 10 7 -8 Z' fill='black'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'repeat-x',
    backgroundSize: '2px 20px',
    backgroundPosition: 'center',
  };

  const cigRemainingStyle = {
    backgroundColor: 'white',
    height: '5px',
    transition: isRefilling ? 'none' : 'width 2s linear',
    width: ((window.getGame().player.currentCig / 1440) * 40).toString() + 'px',
    display: 'flex',
    clipPath: 'path("M 0 0 H 40 V 5 H 0 A 2 2.5 0 0 0 0 0 Z")',
    borderRadius: '0 5px 5px 0',
    transform: 'translateX(2px)',
    minWidth: '5px',
  };

  const cigFilterStyle = {
    height: '5px',
    width: '20px',
    backgroundColor: 'orange',
    borderRadius: '0 5px 5px 0',
    clipPath: 'path("M 0 0 H 20 V 5 H 0 A 2 2.5 0 0 0 0 0 Z")',
  };

  return (
    <div
      className="Header"
      style={{
        visibility: window.getGame().headerActive ? 'visible' : 'hidden',
      }}
    >
      <h6>
        {dayOfWeek} {window.getGame().dayTime == 'am' ? 'Daytime' : 'Evening'}
      </h6>
      <div className="CigStage">
        {/* Lighter flame: only restarts when lightCount changes */}
        {lightCount > 0 && (
          <div className="CigLight" key={lightCount}>
            <div className="CigLightFlame" />
          </div>
        )}
        {cigButtFlying && (
          <div className="CigButt">
            <div className="CigButtEmber" />
            <div className="CigButtPaper" />
            <div className="CigButtFilter" />
          </div>
        )}
        {/* Cigarette: restarts when ashfallCount changes */}
        <div
          className="Cig"
          style={{
            visibility: cigButtFlying ? 'hidden' : undefined,
            animationName: ashfallCount % 2 === 0 ? 'cigTip' : 'cigTipAlt',
          }}
        >
          <div style={cigStyle}>
            <div className="cigAshFall" style={{ width: `${ashWidth}px` }}>
              <div
                style={{
                  position: 'absolute',
                  width: '5px',
                  height: '5px',
                  right: '-4px',
                  backgroundColor: 'black',
                  borderRadius: '50%',
                  background:
                    'repeating-conic-gradient(dimgrey 0% 25%, black 0% 50%) 0 0 / 2px 2px',
                }}
              />
              <div className="CigAsh" key={ashfallCount}>
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    style={{
                      animation: `ashFall ${
                        Math.random() * 3 + 2
                      }s ease-in forwards`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div style={cigRemainingStyle}>
              <div
                className="CigFlame"
                key={window.getGame().player.currentCig}
              />
            </div>

            <div style={cigFilterStyle} />
          </div>
        </div>
      </div>
      <h6>Day {window.getGame().day}</h6>
    </div>
  );
}

export default Header;
