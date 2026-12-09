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

export const saloon = createLocation(
  'saloon',
  '',
  ['_industrialDistrict'],
  {},
  { _industrialDistrict: 'The front door leads into the bar.' },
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
          setPlayerLocation('saloon');
          setBackgroundImg('saloon');
          passTime(180);
        }
      ),
    ]),
  }
);
