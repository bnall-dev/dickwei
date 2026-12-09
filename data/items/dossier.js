import { createItem } from '../items';

import {
  createInteraction,
  createAction,
  createMessage,
  passTime,
} from '../../functions/game';

export const dossier = createItem(
  'dossier',
  'Dossier',
  {},
  'This contains all relevant information regarding your current case.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: "The cover of the black leather folder is embossed with The Agency's insignia. It is designed to hold a broad array of documents.",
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
            text: '',
          },
        ],
        () => true,
        () => {
          openDossier();
        }
      ),
    ]),
  }
);
