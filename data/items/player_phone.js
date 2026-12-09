import { createItem } from '../items';

import {
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../../functions/game';

export const player_phone = createItem(
  'player_phone',
  'Cell Phone',
  {},
  'An untraceable smart phone issued by The Agency.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: 'You take a moment to appreciate your custom wallpaper. The phone has several apps installed.',
          },
        ],

        () => true,
        () => {
          passTime(60);
        }
      ),
    ]),

    use: createInteraction('Use', [
      createAction(
        [
          {
            text: '',
          },
        ],

        () => true,
        () => {
          openPhone();
        }
      ),
    ]),
  }
);
