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

export const officeBuilding = createLocation(
  'officeBuilding',
  '',
  ['lawOffice', 'journalistOffice', 'downtown'],
  {},
  {
    downtown: 'You see a large office building.',
    lawOffice: 'The door leads back into the halls of the office buiding.',
    journalistOffice: "The plaque near the door reads 'The Good Times Daily.'",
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
          setPlayerLocation('officeBuilding');
          setBackgroundImg('officeBuilding');
          passTime(180);
        }
      ),
    ]),
  }
);
