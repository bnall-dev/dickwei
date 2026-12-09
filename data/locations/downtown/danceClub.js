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

export const danceClub = createLocation(
  'danceClub',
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
          setPlayerLocation('danceClub');
          setBackgroundImg('danceClub');
          passTime(180);
        }
      ),
    ]),
  }
);
