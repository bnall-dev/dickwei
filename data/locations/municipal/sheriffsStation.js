import { createLocation, handleMsgUI } from '../../locations';
import {
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setInteractionUIActive,
  setToolsUIActive,
  setMessageActive,
} from '../../../functions/game';

import { scenes } from '../../scenes';

export const sheriffsStation = createLocation(
  'sheriffsStation',
  "Sheriff's Station",
  ['jail', '_municipalDistrict'],
  { player_needs_badge: false },
  {
    _municipalDistrict: "You see the Sheriff's Station.",
    jail: "The secure door leads back into the Sheriff's Station.",
  },
  "You stand in the Sheriff's Station. Several hunting and fishing trophies decorate the walls.",
  [
    createAction(
      scenes.sheriffStation_haveBadge,
      () =>
        window.getGame().locations.sheriffsStation.flags.player_needs_badge ==
          true && window.getGame().player.inventory.includes('player_badge'),
      () => {
        setPlayerLocation('sheriffsStation');
        setBackgroundImg('sheriffsStation');
        setToolsUIActive(false);
        setInteractionUIActive(false);
        setMessageActive(true);
        passTime(180);
      }
    ),
    createAction(
      [
        {
          text: "You enter the Sheriff's Station.",
        },
      ],
      () => true,
      () => {
        handleMsgUI();
        setPlayerLocation('sheriffsStation');
        setBackgroundImg('sheriffsStation');
        passTime(180);
      }
    ),
  ]
);
