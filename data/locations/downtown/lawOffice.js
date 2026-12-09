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
import { officeBuilding } from './officeBuilding';

export const lawOffice = createLocation(
  'lawOffice',
  '',
  ['officeBuilding'],
  {},
  { officeBuilding: 'You see the door to the law office..' },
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
          setPlayerLocation('lawOffice');
          setBackgroundImg('lawOffice');
          passTime(180);
        }
      ),
    ]),
  }
);
