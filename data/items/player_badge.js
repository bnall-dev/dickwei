import { createItem } from '../items';

import {
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../../functions/game';

export const player_badge = createItem(
  'player_badge',
  'Badge',
  {},
  'This badge signifies your authority as a Special Operative for The Agency.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: "It's a gold metal badge featuring The Agency's official insignia. It is affixed to a leather wallet which contains your credentials.",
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
            text: 'You give the badge a polish with your tie and admire its luster.',
          },
        ],
        () => true,
        () => {
          passTime(60);
        }
      ),
    ]),
  }
);
