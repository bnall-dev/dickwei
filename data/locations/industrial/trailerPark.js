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

export const trailerPark = createLocation(
  'trailerPark',
  'Trailer Park',
  ['_industrialDistrict'],
  {},
  {
    _industrialDistrict:
      'You see an old, weather-worn sign for the Outside Heaven Trailer Park.',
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
          setPlayerLocation('trailerPark');
          setBackgroundImg('trailerPark');
          passTime(180);
        }
      ),
    ]),
  }
);
