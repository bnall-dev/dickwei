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
  setNpcImg,
  setSpeaker,
} from '../../../functions/game';
import { downtown } from '../downtown/downtown';

export const _industrialDistrict = createLocation(
  '_industrialDistrict',
  'Industrial District',
  [
    'trailerPark',
    'saloon',
    'cemetery',
    'sawMill',
    'factory',
    '_municipalDistrict',
    'downtown',
  ],
  { road_blocked: true },
  {
    _municipalDistrict:
      'A sturdy bridge crosses the river East into the Industrial District.',
    trailerPark: 'The dirt road winds back into the Industrial District.',
    cemetery: 'The iron gates lead back out into the Industrial District.',
    factory: 'The door leads back out into the Industrial District.',
    downtown: 'The road climbs a steep ledge toward the Industrial District.',
    sawMill: 'The front gates exit back out into the Industrial District.',
    saloon:
      'The blacked out doors exit to the parking lot in the Industrial District.',
  },
  'You are in the Industrial District.',
  [
    createAction(
      [
        {
          text: 'A flatbed truck carrying logs has stopped on the bridge. A couple of its cargo straps have broken and several logs rolled off, blocking the bridge. Several men are helping the driver.',
          func: () => {
            setNpcImg('player');
            setSpeaker('player');
          },
        },
        {
          text: '"They seem to have the situation handled. I\'m sure they\'ll have the way cleared soon enough."',
          func: () => {
            setNpcImg('');
            setSpeaker('');
          },
        },
      ],
      () => window.getGame().locations._industrialDistrict.flags.road_blocked,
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
          text: 'You enter the Industrial District.',
        },
      ],
      () => true,
      () => {
        handleMsgUI();
        setPlayerLocation('_industrialDistrict');
        setBackgroundImg('_industrialDistrict');
        passTime(300);
      }
    ),
  ]
);
