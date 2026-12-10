import { createLocation, handleMsgUI } from '../../locations';

import {
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setMessageActive,
  setSpeaker,
  setToolsUIActive,
  setNpcImg,
  setInteractionUIActive,
  setMessage,
  setChoiceUIActive,
  createMessage,
} from '../../../functions/game';

import { hotel_checkin } from '../../scenes/hotel_checkin';

export const hotel = createLocation(
  'hotel',
  'The Cascadian Grande',
  ['_municipalDistrict'],
  {},
  {
    _municipalDistrict:
      'The hotel resort overlooks a waterfall where the river empties into the lake below. The front door leads into the lobby.',
  },
  'You are in the lobby of the Cascadian Grande Hotel.',
  [
    createAction(
      [
        createMessage(
          'You enter the hotel lobby. No one seems to be present at the concierge desk.',
          () => {
            setNpcImg('player');
            setSpeaker('player');
          }
        ),
        createMessage(
          '"It\'s a nice place, but I doubt we\'ll need a room."',
          () => {
            setNpcImg('');
            setSpeaker('');
            setInteractionUIActive(true);
            setToolsUIActive(true);
            setMessageActive(false);
            setChoiceUIActive(false);
            setMessage([
              {
                text: window.getGame().locations[
                  window.getGame().player.location
                ].displayText,
              },
            ]);
          }
        ),
      ],
      () => window.getGame().npcs.concierge.location != 'hotel',
      () => {
        setToolsUIActive(false);
        setInteractionUIActive(false);
        setMessageActive(true);
        setPlayerLocation('hotel');
        setBackgroundImg('hotel');
        passTime(180);
      }
    ),
    createAction(
      hotel_checkin,
      () =>
        window.getGame().quests.townHall_meeting.subquests.hotel_checkin.active,
      () => {
        setNpcImg('concierge');
        setPlayerLocation('hotel');
        setBackgroundImg('hotel');
        passTime(180);
      }
    ),
    createAction(
      [createMessage('You enter the hotel lobby.')],
      () => true,
      () => {
        handleMsgUI();
        setPlayerLocation('hotel');
        setBackgroundImg('hotel');
        passTime(180);
      }
    ),
  ]
);
