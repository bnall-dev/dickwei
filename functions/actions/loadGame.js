import {
  setChoiceUIActive,
  setInteractionUIActive,
  setToolsUIActive,
  setMessageActive,
} from '../game';

export function loadGame(setGame) {
  const savedGame = localStorage.getItem('savedGame_1');

  if (savedGame) {
    window.setGame(JSON.parse(savedGame));
    setMessage([
      { text: '*Game Loaded*' },
      {
        text: `It is ${
          Object.values(window.getGame().weekDays).find(
            d => d.day == window.getGame().day % 7
          ).name
        }${window.getGame().dayTime == 'pm' ? ' evening' : ''}, day ${
          window.getGame().day
        } of your investigation.`,
        func: () => {
          setChoiceUIActive(false);
          setInteractionUIActive(true);
          setToolsUIActive(true);
        },
      },
    ]);
    setChoiceUIActive(false);
    setMessageActive(true);
  }
}
