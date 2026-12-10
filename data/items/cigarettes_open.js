import { createItem } from '../items';

import {
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../../functions/game';

export const cigarettes_open = createItem(
  'cigarettes_open',
  'Cigarettes',
  {},
  "It's an open pack of cigarettes.",
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: () =>
              `Your favorite brand. There's ${
                window.getGame().player.cigs
              } left.`,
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
            text: 'You stand around for a while and smoke an entire cigarette before moving on.',
            func: ()=>{
                      window.setGame((prev) => ({
          ...prev,
          player: {
            ...prev.player,
            currentCig: 0,
          },
        }));
            }
          },
        ],
        () => true,
        () => {
          window.setGame((prev) => ({
            ...prev,
            player: {
              ...prev.player,
              cigs: prev.player.cigs - 1,
              currentCig: 1
            },
          }));
          
          
        




        }
      ),
    ]),
  }
);
