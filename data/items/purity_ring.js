import { createItem } from '../items';

import {
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../../functions/game';

export const purity_ring = createItem(
  'purity_ring',
  'Purity Ring',
  { isWorn: false },
  'Grace Orlean wore this ring as a symbol of her commitment to waiting for true love.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: "A simple gold band. The inscription inside reads, 'O N E \u00A0F L E S H'.",
          },
        ],
        () => !window.getGame().items.purity_ring.flags.isWorn,
        () => {
          passTime(30);
        }
      ),

      createAction(
        [
          {
            text: "A simple gold band. It's on your right pinky finger.",
          },
        ],
        () => window.getGame().items.purity_ring.flags.isWorn,
        () => {
          passTime(30);
        }
      ),
    ]),

    use: createInteraction('Use', [
      createAction(
        [
          {
            text: 'You slide the ring onto your right pinky finger.',
          },
        ],
        () => !window.getGame().items.purity_ring.flags.isWorn,
        () => {
          triggerFlag('items', 'purity_ring', 'isWorn', true);
          passTime(10);
        }
      ),

      createAction(
        [createMessage('You take the ring off.')],
        () => window.getGame().items.purity_ring.flags.isWorn,
        () => {
          triggerFlag('items', 'purity_ring', 'isWorn', false);
          passTime(10);
        }
      ),
    ]),
  }
);
