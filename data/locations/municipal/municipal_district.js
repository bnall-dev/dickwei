import { createLocation, handleMsgUI } from '../../locations';
import {
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  createMessage,
  setMusic,
} from '../../../functions/game';

export const municipal_district = createLocation(
  'municipal_district',
  'Municipal District',
  [
    'hotel',
    'sheriffs_station',
    'town_hall',

    'hospital',
    'residential_district',
    'industrial_district',
    'outskirts',
  ],
  {},
  {
    outskirts:
      'The road leads East, where you can see peeks of a few buildings beyond the trees.',
    residential_district:
      'The road leads North, toward the Municipal district.',
    industrial_district: 'The road leads West, toward the Municipal District.',
    hotel: 'The lobby door exits back to the Municipal District.',
    town_hall: 'The front door leads back outside to the Municipal District.',
    sheriffs_station:
      'The front door leads back outside to the Municipal District.',
    hospital: 'The front door leads back outside to the Municipal District.',
  },

  'You stand in the Municipal District.',
  [
    createAction(
      [createMessage('You enter the Municipal District.')],
      () => true,
      () => {
        handleMsgUI();
        setPlayerLocation('municipal_district');
        setBackgroundImg('municipal_district');
        passTime(300);
        setMusic('municipal');
        window.resumeMusic();
      }
    ),
  ]
);
