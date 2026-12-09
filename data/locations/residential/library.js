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
import { _residentialDistrict } from './_residentialDistrict';

export const library = createLocation(
  'library',
  '',
  ['highSchool', '_residentialDistrict'],
  {},
  { _residentialDistrict: '', highSchool: '' },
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
          setPlayerLocation('library');
          setBackgroundImg('library');
          passTime(180);
        }
      ),
    ]),
  }
);
