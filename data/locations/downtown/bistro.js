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

export const bistro = createLocation(
  'bistro',
  '',
  ['downtown'],
  {},
  { downtown: '' },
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
          setPlayerLocation('bistro');
          setBackgroundImg('bistro');
          passTime(180);
        }
      ),
    ]),
  }
);
