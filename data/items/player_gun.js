import { createItem } from '../items';

import {
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../../functions/game';

export const player_gun = createItem(
  'player_gun',
  'Gun',
  {},
  'Your trusty sidearm. For emergencies only.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: "It's a customized snub-nose revolver chambered in .357 Magnum. It holds six rounds, more than enough.",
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
            text: 'You take several moments to deeply consider the matter before deciding that now is not the time for that.',
          },
        ],
        () => true,
        () => {
          passTime(300);
        }
      ),
    ]),
  }
);
