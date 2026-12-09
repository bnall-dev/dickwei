import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  passTime,
  setSpeaker,
  createMessage,
} from '../../functions/game';

export const journalist = createNpc(
  'journalist',
  'Journalist Name',
  'Man with Notepad',
  '',
  '',
  { have_met: false },
  'His eyes dart back and forth as he occasionally scribbles on his pad',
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
