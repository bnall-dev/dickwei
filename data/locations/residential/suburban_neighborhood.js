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
import { gwens_house } from './gwens_house';
import { _residentialDistrict } from './_residentialDistrict';

export const suburban_neighborhood = createLocation(
  'suburban_neighborhood',
  'Suburban Neighborhood',
  ['_residentialDistrict'],
  {},
  {
    _residentialDistrict: 'The main road splits off into a neighborhood.',
  },
  'You are in the Suburban Neighborhood.',
  {
    go: createInteraction('Go', [
      createAction(
        [
          {
            text: 'You enter the suburban neighborhood.',
          },
        ],
        () => {
          handleMsgUI('locations', 'suburban_neighborhood', 'go', 0);
          setPlayerLocation('suburban_neighborhood');
          setBackgroundImg('suburban_neighborhood');
          passTime(180);
        },
        () => true
      ),
    ]),
  }
);
