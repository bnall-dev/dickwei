import {
  setMessageActive,
  setChoiceUIActive,
  setBackgroundImg,
  setMessage,
  setNpcImg,
  setSpeaker,
  setHeaderActive,
  setInteractionUIActive,
  setToolsUIActive,
  setMusic,
} from '../game';

export function startNewGame() {
  setMessageActive(true);
  setChoiceUIActive(false);
  setBackgroundImg('opening1');
  setMusic('');
  setMessage([
    {
      text: 'You are driving deep in the mountains, on the way to investigate a very important case.',
      func: () => {
        setBackgroundImg('opening2');
      },
    },
    {
      text: 'As you apprach your destination, something suddenly averts your attention and the car spins out of control!',
      func: () => {
        setBackgroundImg('opening3');
      },
    },
    {
      text: "Miraculously, you aren't harmed, but your car has been wrapped around a tree.",
      func: () => {
        setNpcImg('player');
        setSpeaker('player');
      },
    },
    {
      text: '"I can\'t believe I survived that! I shall take it as a cosmic mandate that I must solve this case!"',
    },
    {
      text: '"But it looks like we\'re on foot from here..."',
      func: () => {
        setNpcImg('');
        setSpeaker('');
      },
    },
    {
      text: 'You light up a cigarette.',
      func: () => {
        setBackgroundImg('outskirts');
        setHeaderActive(true);
        setInteractionUIActive(true);
        setToolsUIActive(true);
        setMusic('outskirts');
      },
    },
  ]);
}
