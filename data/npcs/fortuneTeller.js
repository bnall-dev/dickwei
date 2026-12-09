import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  passTime,
  setSpeaker,
  createMessage,
} from '../../functions/game';

export const fortuneTeller = createNpc(
  'fortuneTeller',
  'Fortune Teller Name',
  'Fortune Teller',
  '',
  '',
  { have_met: false },
  '',
  {
    examine: createInteraction('Examine', [
      createAction(
        [createMessage('')],
        () => true,
        () => {}
      ),
    ]),
    investigate: createInteraction('Investigate', [
      createAction(
        [createMessage('')],
        () => true,
        () => {}
      ),
    ]),
    chat: createInteraction('Chat', [
      createAction(
        [createMessage('')],
        () => true,
        () => {}
      ),
    ]),
  },
  {
    sunday: {
      am: 'newAgeStore',
      pm: 'newAgeStore',
    },
    monday: {
      am: 'newAgeStore',
      pm: 'newAgeStore',
    },
    tuesday: {
      am: 'newAgeStore',
      pm: 'newAgeStore',
    },
    wednesday: {
      am: 'newAgeStore',
      pm: 'newAgeStore',
    },
    thursday: {
      am: 'newAgeStore',
      pm: 'newAgeStore',
    },
    friday: {
      am: 'newAgeStore',
      pm: 'newAgeStore',
    },
    saturday: {
      am: 'newAgeStore',
      pm: 'newAgeStore',
    },
  }
);
