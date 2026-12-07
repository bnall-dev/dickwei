export function endDay() {
  window.setGame(prev => ({
    ...prev,

    message: [
      { text: 'You ran out of smokes!' },
      { text: 'You return to the hotel to rest and restock.' },
      prev.dayTime == 'am'
        ? {
            text:
              'The sun sets outside your window. It is now evening. You light up a cigarette.',
          }
        : {
            text:
              'You fall asleep until your alarm wakes you. It is ' +
              window.getGame().weekDays[
                Object.keys(window.getGame().weekDays).find(
                  d =>
                    window.getGame().weekDays[d].day ==
                    (window.getGame().day + 1) % 7
                )
              ].name +
              ', day ' +
              (window.getGame().day + 1) +
              ' of your investigation. You light up a cigarette.',
          },
    ],
    dayTime: prev.dayTime == 'am' ? 'pm' : 'am',
    day: prev.dayTime == 'am' ? prev.day : prev.day + 1,
    player: {
      ...prev.player,
      currentCig: 1440,
      cigs: 19,
      location: 'player_room',
    },
    messageActive: true,
    interactionUIActive: false,
    toolsUIActive: false,
    choiceUIActive: false,
    currentObj: prev.locations.player_room,
    sceneActive: true,
  }));
}
