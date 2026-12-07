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

export const high_school = createLocation(
  'high_school',
  'Goodwood High',
  ['residential_district'],
  {},
  {
    residential_district:
      'Beyond the campus gates are several buildings and sports facilities.',
  },
  'You stand on campus at GoodWood High School.',
  [
    createAction(
      [
        {
          text:
            "The front door is locked. The school doesn't appear to be open on Sundays.",
        },
      ],
      () => window.getGame().day % 7 == 1,
      () => {
        setMessageActive(true);
        setInteractionUIActive(false);
        setToolsUIActive(false);
        passTime(60);
      }
    ),
    createAction(
      [
        {
          text: 'You enter the High School.',
        },
      ],
      () => true,
      () => {
        handleMsgUI();
        setPlayerLocation('high_school');
        setBackgroundImg('high_school');
        passTime(180);
      }
    ),
  ]
);
