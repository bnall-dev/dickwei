import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  handleMsgUI,
  passTime,
  setSpeaker,
} from '../../functions/game';

export const teacher = createNpc(
  'teacher',
  'teacher Name',
  'Teacher',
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
          handleMsgUI(
            window.getGame().npcs.teacher.interactions.examine.actions[0]
              .message
          );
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
          handleMsgUI(
            window.getGame().npcs.teacher.interactions.investigate.actions[0]
              .message
          );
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
          handleMsgUI(
            window.getGame().npcs.teacher.interactions.chat.actions[0].message
          );
        },
        () => true
      ),
    ]),
  },
  {
    sunday: {
      am: '',
      pm: '',
    },
    monday: {
      am: 'highSchool',
      pm: '',
    },
    tuesday: {
      am: 'highSchool',
      pm: '',
    },
    wednesday: {
      am: 'highSchool',
      pm: '',
    },
    thursday: {
      am: 'highSchool',
      pm: '',
    },
    friday: {
      am: 'highSchool',
      pm: '',
    },
    saturday: {
      am: '',
      pm: '',
    },
  }
);
