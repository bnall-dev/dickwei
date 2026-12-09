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

export const newAgeStore = createLocation(
  'newAgeStore',
  'The Calm Palm',
  ['downtown'],
  {},
  { downtown: 'You see a new age store.' },
  'You are in the Calm Palm.',
  {
    go: createInteraction('Go', [
      createAction(
        [
          {
            text: 'You enter the Calm Palm.',
          },
        ],
        () => true,
        () => {
          setPlayerLocation('newAgeStore');
          setBackgroundImg('newAgeStore');
          passTime(180);
        }
      ),
    ]),
  }
);
