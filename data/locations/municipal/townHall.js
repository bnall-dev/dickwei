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

import { scenes } from '../../scenes';

export const townHall = createLocation(
  'townHall',
  'Town Hall',
  ['mayorsOffice', '_municipalDistrict'],
  {},
  {
    _municipalDistrict: 'You see the Town Hall in the center of the district.',
    mayorsOffice: 'The office door exits back into the Town Hall.',
  },
  'You are in the Town Hall.',
  [
    createAction(
      scenes.townHall_meeting,
      () =>
        window.getGame().quests.townHall_meeting.subquests.hotel_checkin
          .complete
    ),
    createAction(
      [
        {
          text: "The door is locked. The town hall doesn't appear to be open on Sundays.",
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

        setPlayerLocation('townHall');
        setBackgroundImg('townHall');
        passTime(180);
      }
    ),
  ]
);
