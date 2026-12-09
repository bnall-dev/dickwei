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

export const journalistOffice = createLocation(
  'journalistOffice',
  'The Good Times Daily',
  ['officeBuilding'],
  {},
  {
    officeBuilding:
      'The door exits back into the halls of the office building.',
  },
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
          setPlayerLocation('journalistOffice');
          setBackgroundImg('journalistOffice');
          passTime(180);
        }
      ),
    ]),
  }
);
