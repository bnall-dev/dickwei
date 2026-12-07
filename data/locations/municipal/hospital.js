import { createLocation, handleMsgUI } from '../../locations';
import {
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setInteractionUIActive,
  setToolsUIActive,
  setMessageActive,
  createMessage,
} from '../../../functions/game';
import { scenes } from '../../scenes';

export const hospital = createLocation(
  'hospital',
  'Old Growth Memorial',
  ['morgue', 'municipal_district'],
  {},
  {
    municipal_district:
      'Automatic sliding doors enter into the hospital lobby.',
    morgue: 'The stairs lead up to the door back into the hospital.',
  },
  'You stand in the lobby of the Old Growth Memorial Hospital.',
  [
    createAction(
      scenes.autopsy,
      () => window.getGame().quests.autopsy.active,
      () => {
        setInteractionUIActive(false);
        setPlayerLocation('morgue');
        setToolsUIActive(false);
        setMessageActive(true);
        setBackgroundImg('hospital');
        passTime(180);
      }
    ),
    createAction(
      [createMessage('You enter the hospital lobby.')],
      () => true,
      () => {
        handleMsgUI();

        setPlayerLocation('hospital');
        setBackgroundImg('hospital');
        passTime(180);
      }
    ),
  ]
);
