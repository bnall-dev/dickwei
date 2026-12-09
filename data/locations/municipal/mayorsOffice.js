import { createLocation, handleMsgUI } from '../../locations';
import {
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  createMessage,
} from '../../../functions/game';

export const mayorsOffice = createLocation(
  'mayorsOffice',
  "Mayor's Office",
  ['townHall'],
  {},
  { townHall: "A fine wooden door leads to the Mayor's office." },
  "You are in the Mayor's Office.",

  [
    createAction(
      [createMessage("You enter the Mayor's Office.")],
      () => true,
      () => {
        handleMsgUI();
        setPlayerLocation('mayorsOffice');
        setBackgroundImg('mayorsOffice');
        passTime(180);
      }
    ),
  ]
);
