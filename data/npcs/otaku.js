import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  passTime,
  setSpeaker,
  createMessage,
} from '../../functions/game';

export const otaku = createNpc(
  'otaku',
  'Otaku Name',
  'Nerdy Kid',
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
      am: '',
      pm: '',
    },
    monday: {
      am: '',
      pm: '',
    },
    tuesday: {
      am: '',
      pm: '',
    },
    wednesday: {
      am: '',
      pm: '',
    },
    thursday: {
      am: '',
      pm: '',
    },
    friday: {
      am: '',
      pm: '',
    },
    saturday: {
      am: '',
      pm: '',
    },
  }
);
