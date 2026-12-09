import { createItem } from '../items';

import {
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../../functions/game';

export const hotel_keycard = createItem(
  'hotel_keycard',
  'Hotel Keycard',
  {},
  'This will give you access to the elevator at the Cascadian Grande.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: "It's a simple plastic card displaying the hotel's logo and a graphic of a waterfall.",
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
            text: 'It should work automatically when you use the elevator.',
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
