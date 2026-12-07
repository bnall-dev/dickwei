import { createLocation, handleMsgUI } from '../../locations';
import {
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setNpcImg,
  setMessageActive,
  setInteractionUIActive,
  setToolsUIActive,
  triggerFlag,
  createMessage,
} from '../../../functions/game';

import { scenes } from '../../scenes';

export const jail = createLocation(
  'jail',
  'Jail',
  ['sheriffs_station'],
  {
    first_go: false,
  },
  { sheriffs_station: 'A secure door leads toward the jail cells.' },
  'You are in the Jail.',
  [
    //First time entering
    createAction(
      scenes.jail_first_go,
      () => window.getGame().locations.jail.flags.first_go == false,
      () => {
        setMessageActive(true);
        setInteractionUIActive(false);
        setToolsUIActive(false);
        setNpcImg('drew');

        triggerFlag(
          'locations',
          'sheriffs_station',
          'player_needs_badge',
          true
        );
        triggerFlag('locations', 'jail', 'first_go', true);

        passTime(180);
      }
    ),
    createAction(
      [createMessage('You enter the Jail.')],
      () => window.getGame().player.inventory.includes('jail_key'),
      () => {
        handleMsgUI();
        setBackgroundImg('jail');
        setPlayerLocation('jail');
        passTime(60);
      }
    ),
    //default
    createAction(
      [
        createMessage(
          'The door is locked. Only someone with a key can get in.'
        ),
      ],
      () => true,
      () => {
        passTime(30);
      }
    ),
  ]
);
