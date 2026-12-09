import { createLocation, handleMsgUI } from '../../locations';
import {
  createInteraction,
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setMessageActive,
  setInteractionUIActive,
  setToolsUIActive,
} from '../../../functions/game';

export const arcade = createLocation(
  'arcade',
  '',
  ['downtown'],
  {},
  { downtown: 'You see an arcade.' },
  'You are in ',
  {
    go: createInteraction('Go', [
      createAction(
        [
          {
            text: 'You enter ',
          },
        ],
        () => true,
        () => {
          setPlayerLocation('arcade');
          setBackgroundImg('arcade');
          passTime(180);
        }
      ),
    ]),
  }
);
