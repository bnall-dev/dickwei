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

  var npcOptions = ['old_woman'];
  var npcOptionsRemaining = npcOptions.map((npc, i) => {
    if (!arr.includes[npc]) {
      return npc;
    }
  });

  var npcActions = npcOptionsRemaining.map((npc, i) => {
    return npc, [
      createAction(
        [createMessage('question/answer',
          ()=>{
             arr.push(npc)
             continueExamination()
          }
        )],
        () => true,
        () => {

        }
      ),
    ]);
  });

  window.setGame((prev) => ({
    ...prev,
    interaction: npcActions,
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
