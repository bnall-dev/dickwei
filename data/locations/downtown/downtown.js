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
import { apartments } from './apartments';
import { officeBuilding } from './officeBuilding';
import { newAgeStore } from './newAgeStore';
import { _residentialDistrict } from '../residential/_residentialDistrict';
import { _industrialDistrict } from '../industrial/_industrialDistrict';
import { danceClub } from './danceClub';

export const downtown = createLocation(
  'downtown',
  'Downtown',
  [
    'mall',
    'cafe',
    'theater',
    'bistro',
    'danceClub',
    'arcade',
    'apartments',
    'officeBuilding',
    'newAgeStore',
    '_residentialDistrict',
    '_industrialDistrict',
  ],
  { road_fixed: true },
  {
    mall: 'The front doors exit back to the streets of downtown.',
    apartments: 'The front doors exit back to the streets of downtown.',
    officeBuilding: 'The front doors exit back to the streets of downtown.',
    arcade: 'The front doors exit back to the streets of downtown.',
    newAgeStore: 'The front doors exit back to the streets of downtown.',
    _residentialDistrict: 'The road leads East toward Downtown.',
    _industrialDistrict: 'The road slopes South toward Downtown.',
    bistro: '',
    danceClub: '',
    theater: '',
    cafe: '',
  },
  'You are Downtown.',
  {
    go: createInteraction('Go', [
      createAction(
        [
          {
            text: 'You go Downtown.',
          },
        ],
        () => {
          handleMsgUI('locations', 'downtown', 'go', 0);
          setPlayerLocation('downtown');
          setBackgroundImg('downtown');
          passTime(300);
        },
        () => true
      ),
    ]),
  }
);
