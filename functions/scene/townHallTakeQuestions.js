import {
  setChoiceUIActive,
  setMessageActive,
  setMessage,
  setNpcImg,
  setSpeaker,
  resetMessageIndex,
  createAction,
  createInteraction,
  createMessage,
} from '../game';

import { scenes } from '../../data/scenes';

export function townHallTakeQuestions(arr) {
  function continueExamination() {
    if (arr.length < 3) {
      townHallTakeQuestions(arr);
    } else {
      setChoiceUIActive(false);
      setMessageActive(true);
      setMessage(scenes.town_hall_meeting2);
      // All three examined. Continue the scene here.
    }
  }

  window.setGame((prev) => ({
    ...prev,
    interaction: [
      createInteraction('DESCRIPTION', [
        createAction(
          [createMessage('', () => continueExamination())],
          () => true,
          () => {
            setMessageActive(true);
            setChoiceUIActive(false);
            if (!arr.includes('npc')) {
              arr.push('npc');
            }
          }
        ),
      ]),
    ],
  }));
  setSpeaker('');
  setNpcImg('');
  setChoiceUIActive(true);
  setMessageActive(false);
  resetMessageIndex();
  setMessage([
    {
      text: 'You look across the faces in the crowd. Several People have their hand raised.',
    },
  ]);
}
