import { createLocation, handleMsgUI } from '../../locations';
import {
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  createMessage,
  setMusic,
} from '../../../functions/game';

export const _municipalDistrict = createLocation(
  '_municipalDistrict',
  'Municipal District',
  [
    'hotel',
    'sheriffsStation',
    'townHall',

    'hospital',
    '_residentialDistrict',
    '_industrialDistrict',
    'outskirts',
  ],
  {},
  {
    outskirts:
      'The road leads East, where you can see peeks of a few buildings beyond the trees.',
    _residentialDistrict:
      'The road leads North, toward the Municipal district.',
    _industrialDistrict: 'The road leads West, toward the Municipal District.',
    hotel: 'The lobby door exits back to the Municipal District.',
    townHall: 'The front door leads back outside to the Municipal District.',
    sheriffsStation:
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
        setPlayerLocation('_municipalDistrict');
        setBackgroundImg('_municipalDistrict');
        passTime(300);
        setMusic('municipal');
        window.resumeMusic();
      }
    ),
  ]
);
