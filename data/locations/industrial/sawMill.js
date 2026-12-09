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

export const sawMill = createLocation(
  'sawMill',
  '',
  ['_industrialDistrict'],
  {},
  { _industrialDistrict: 'You see the front gates to the saw mill.' },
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
          setPlayerLocation('sawMill');
          setBackgroundImg('sawMill');
          passTime(180);
        }
      ),
    ]),
  }
);
