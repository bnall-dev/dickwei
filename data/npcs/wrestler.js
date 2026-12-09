import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  passTime,
  setSpeaker,
  createMessage,
} from '../../functions/game';

export const wrestler = createNpc(
  'wrestler',
  'Wrestler Name',
  'Wrestler',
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
      am: 'church',
      pm: 'wrestlers_house',
    },
    monday: {
      am: 'highSchool',
      pm: 'gym',
    },
    tuesday: {
      am: 'highSchool',
      pm: 'wrestlers_house',
    },
    wednesday: {
      am: 'gym',
      pm: 'wrestlers_house',
    },
    thursday: {
      am: 'highSchool',
      pm: 'gym',
    },
    friday: {
      am: 'highSchool',
      pm: 'arcade',
    },
    saturday: {
      am: 'mall',
      pm: 'wrestlers_house',
    },
  }
);
