import { createLocation, handleMsgUI } from '../../locations';
import {
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setMessageActive,
  setInteractionUIActive,
  setToolsUIActive,
} from '../../../functions/game';

import { town_hall_meeting } from '../../scenes/town_hall_meeting';

export const town_hall = createLocation(
  'town_hall',
  'Town Hall',
  ['mayors_office', 'municipal_district'],
  {},
  {
    municipal_district: 'You see the Town Hall in the center of the district.',
    mayors_office: 'The office door exits back into the Town Hall.',
  },
  'You are in the Town Hall.',
  [
    createAction(
      town_hall_meeting,
      () =>
        window.getGame().quests.town_hall_meeting.subquests.hotel_checkin
          .complete
    ),
    createAction(
      [
        {
          text:
            "The door is locked. The town hall doesn't appear to be open on Sundays.",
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
          text: 'You enter the Town Hall.',
        },
      ],
      () => true,
      () => {
        handleMsgUI();

        setPlayerLocation('town_hall');
        setBackgroundImg('town_hall');
        passTime(180);
      }
    ),
  ]
);
