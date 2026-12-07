import {
  setChoiceUIActive,
  setMessageActive,
  setBackgroundImg,
  setMessage,
  setNpcImg,
  setSpeaker,
  resetMessageIndex,
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../game';

import { scenes } from '../../data/scenes';

export function examineBody(arr) {
  setMessage([{ text: 'You grasp the edge of the sheet covering the body.' }]);
  setBackgroundImg('corpse');
  function continueExamination() {
    if (!['face', 'body', 'legs'].every((i) => arr.includes(i))) {
      examineBody(arr);
    } else {
      setChoiceUIActive(false);
      setMessageActive(true);
      setBackgroundImg('corpse');
      setMessage(scenes.autopsy2);
      // All three examined. Continue the scene here.
    }
  }

  window.setGame((prev) => ({
    ...prev,
    interaction: [
      createInteraction('Examine Face', [
        createAction(
          [
            createMessage('You reveal the face of Grace Orlean.', () => {
              setNpcImg('player');
              setSpeaker('player');
            }),
            createMessage('"A damn shame..."', () => {
              setSpeaker('');
              setNpcImg('');
              continueExamination();
            }),
          ],
          () => true,
          () => {
            setBackgroundImg('grace_face');
            setMessageActive(true);
            setChoiceUIActive(false);
            if (!arr.includes('face')) {
              arr.push('face');
            }
            passTime(10);
          }
        ),
      ]),
      createInteraction('Examine Body', [
        createAction(
          [
            createMessage('You examine the body for signs of injury.', () => {
              setSpeaker('player');
              setNpcImg('player');
            }),
            createMessage(
              '"She really took a beating... but nothing looks immediately life-threatening..."',
              () => {
                setSpeaker('');
                setNpcImg('');
                continueExamination();
              }
            ),
          ],
          () => true,
          () => {
            setBackgroundImg('grace_body');
            setMessageActive(true);
            setChoiceUIActive(false);
            if (!arr.includes('body')) {
              arr.push('body');
            }
            passTime(10);
          }
        ),
      ]),
      createInteraction('Examine Extremities', [
        createAction(
          [
            createMessage('You check her arms and legs.', () => {
              setNpcImg('player');
              setSpeaker('player');
            }),
            createMessage(
              '"Looks like she ran barefoot and even crawled away from her attacker..."',
              () => {
                setSpeaker('');
                setNpcImg('');
                continueExamination();
              }
            ),
          ],
          () => true,
          () => {
            setBackgroundImg('grace_legs');
            setMessageActive(true);
            setChoiceUIActive(false);
            if (!arr.includes('legs')) {
              arr.push('legs');
            }
            passTime(10);
          }
        ),
      ]),
    ],
  }));
  passTime(30);
  setBackgroundImg('corpse');
  setSpeaker('');
  setNpcImg('');
  setChoiceUIActive(true);
  setMessageActive(false);
  resetMessageIndex();
}
