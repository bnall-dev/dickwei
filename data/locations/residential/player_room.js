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

export const player_room = createLocation(
  'player_room',
  'Your Room',
  [],
  {},
  {},
  'You are in your hotel room.',
  {}
);
