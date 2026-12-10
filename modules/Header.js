import React from 'react';

const { useState, useEffect } = React;

function Header({ ashWidth, lightCount, cigButtFlying }) {
  const [ashfallCount, setAshfallCount] = useState(0);

  useEffect(() => {
    setAshfallCount((prev) => prev + 1);
  }, [ashWidth]);

  const dayOfWeek = Object.values(window.getGame().weekDays).find(
    (d) => d.day == window.getGame().day % 7
  ).abbrev;

  const cigStyle = {
    position: 'relative',
    height: '5px',
    width: '60px',
    display: 'flex',
    justifyContent: 'flex-end',
    backgroundColor: 'dimgrey',
    background:
      'repeating-linear-gradient(80deg, black 0px, black 1px, dimgrey 1px, dimgrey 2px)',
  };

  const cigRemainingStyle = {
    backgroundColor: 'white',
    height: '5px',
    transition: 'width 2s linear',
    width: ((window.getGame().player.currentCig / 1440) * 40).toString() + 'px',
    display: 'flex',
  };

  const cigFilterStyle = {
    height: '5px',
    width: '20px',
    backgroundColor: 'orange',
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
          key={ashfallCount}
          style={{
            visibility: cigButtFlying ? 'hidden' : undefined,
          }}
        >
          <div style={cigStyle}>
            <div className="cigAshFall" style={{ width: `${ashWidth}px` }}>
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
