import { createItem } from '../items';

import {
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../../functions/game';

export const hospital_keycard = createItem(
  'hospital_keycard',
  'Hospital Keycard',
  {},
  'This will give you access to the morgue.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: "It's a simple plastic card attached to a lanyard.",
          },
        ],
        () => true,
        () => {
          passTime(30);
        }
      ),
    ]),

    use: createInteraction('Use', [
      createAction(
        [
          {
            text: 'It should work automatically as you move throughout the hospital.',
          },
        ],
        () => true,
        () => {
          passTime(30);
        }
      ),
    ]),
  }
);
