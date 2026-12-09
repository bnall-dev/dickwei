import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  handleMsgUI,
  passTime,
  setSpeaker,
} from '../../functions/game';

export const coach = createNpc(
  'coach',
  'coach Name',
  'Coach',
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
            window.getGame().npcs.coach.interactions.examine.actions[0].message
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
            window.getGame().npcs.coach.interactions.investigate.actions[0]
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
            window.getGame().npcs.coach.interactions.chat.actions[0].message
          );
        },
        () => true
      ),
    ]),
  },
  {
    sunday: {
      am: 'highSchool',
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
      am: 'highSchool',
      pm: '',
    },
  }
);
