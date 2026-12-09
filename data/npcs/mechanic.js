import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  handleMsgUI,
  passTime,
  setSpeaker,
} from '../../functions/game';

export const mechanic = createNpc(
  'mechanic',
  'Mechanic Name',
  'Mechanic',
  '',
  '',
  { have_met: false },
  '',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: '',
          },
        ],
        () => {
          handleMsgUI('npcs', 'mechanic', 'examine', 0);
        },
        () => true
      ),
    ]),
    investigate: createInteraction('Investigate', [
      createAction(
        [
          {
            text: '',
          },
        ],
        () => {
          handleMsgUI('npcs', 'mechanic', 'investigate', 0);
        },
        () => true
      ),
    ]),
    chat: createInteraction('Chat', [
      createAction(
        [
          {
            text: '',
          },
        ],
        () => {
          handleMsgUI('npcs', 'mechanic', 'chat', 0);
        },
        () => true
      ),
    ]),
  },
  {
    sunday: {
      am: 'gasStation',
      pm: 'gasStation',
    },
    monday: {
      am: 'gasStation',
      pm: 'gasStation',
    },
    tuesday: {
      am: 'gasStation',
      pm: 'gasStation',
    },
    wednesday: {
      am: 'gasStation',
      pm: 'gasStation',
    },
    thursday: {
      am: 'gasStation',
      pm: 'gasStation',
    },
    friday: {
      am: 'gasStation',
      pm: 'gasStation',
    },
    saturday: {
      am: 'gasStation',
      pm: 'gasStation',
    },
  }
);
