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
import { _industrialDistrict } from './_industrialDistrict';

export const factory = createLocation(
  'factory',
  'Abandoned Factory',
  ['_industrialDistrict'],
  {},
  {
    _industrialDistrict:
      'The front doors of the derilict building have long since rotted off their hinges.',
  },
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
          setPlayerLocation('factory');
          setBackgroundImg('factory');
          passTime(180);
        }
      ),
    ]),
  }
);
