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

export const gasStation = createLocation(
  'gasStation',
  'Last Stop',
  ['_residentialDistrict'],
  {},
  {
    _residentialDistrict:
      'The fuel station has gas pumps, a garage, and a convenience store.',
  },
  'You are at the Last Stop Fuel Depot.',
  {
    go: createInteraction('Go', [
      createAction(
        [
          {
            text: 'You enter the Gas Station.',
          },
        ],
        () => {
          handleMsgUI('locations', 'gasStation', 'go', 0);
          setPlayerLocation('gasStation');
          setBackgroundImg('gasStation');
          passTime(180);
        },
        () => true
      ),
    ]),
  }
);
