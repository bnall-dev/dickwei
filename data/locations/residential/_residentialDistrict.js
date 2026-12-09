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
import { suburban_neighborhood } from './suburban_neighborhood';

export const _residentialDistrict = createLocation(
  '_residentialDistrict',
  'Residential District',
  [
    'highSchool',
    'diner',
    'gasStation',
    'church',
    'suburban_neighborhood',
    '_municipalDistrict',
    'downtown',
  ],
  {
    road_blocked: true,
  },
  {
    downtown: 'The road leads West, toward the Residential District.',
    _municipalDistrict: 'The road leads South to the Residential District.',
    highSchool: 'The campus gate exits back into the Residential District.',
    diner: 'The front door leads back outside into the Residential District.',
    church: 'The front door leads back outside into the Residential District.',
    gasStation:
      'The front door leads back outside into the Residential District.',
    suburban_neighborhood:
      'The road into the neighborhood exits back out into the Residential District.',
  },
  'You are in the Residential District.',
  [
    createAction(
      [
        {
          text: '',
        },
      ],
      () => window.getGame().locations._residentialDistrict.flags.road_blocked,
      () => {
        passTime(60);
        setMessageActive(true);
        setInteractionUIActive(false);
        setToolsUIActive(false);
      }
    ),
    createAction(
      [
        {
          text: 'You enter the Residential District.',
        },
      ],
      () => true,
      () => {
        handleMsgUI();
        setPlayerLocation('_residentialDistrict');
        setBackgroundImg('_residentialDistrict');
        passTime(300);
      }
    ),
  ]
);
