import { createItem } from '../items';

import {
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../../functions/game';

export const bone_ring = createItem(
  'bone_ring',
  'White Ring',
  { isWorn: true },
  'A memento.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: "A simple band the color of bone. The inscription inside reads, 'O N E \u00A0F L E S H'.",
          },
        ],
        () => !window.getGame().items.bone_ring.flags.isWorn,
        () => {
          passTime(30);
        }
      ),

      createAction(
        [
          {
            text: "A simple band the color of bone. It's on your left pinky finger.",
          },
        ],
        () => window.getGame().items.bone_ring.flags.isWorn,
        () => {
          passTime(30);
        }
      ),
    ]),

    use: createInteraction('Use', [
      createAction(
        [
          {
            text: 'You slide the ring onto your left pinky finger.',
          },
        ],
        () => !window.getGame().items.bone_ring.flags.isWorn,
        () => {
          triggerFlag('items', 'bone_ring', 'isWorn', true);
          passTime(10);
        }
      ),

      createAction(
        [createMessage('You take the ring off.')],
        () => window.getGame().items.bone_ring.flags.isWorn,
        () => {
          triggerFlag('items', 'bone_ring', 'isWorn', false);
          passTime(10);
        }
      ),
    ]),
  }
);
