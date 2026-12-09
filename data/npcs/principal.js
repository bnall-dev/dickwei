import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  handleMsgUI,
  passTime,
  setSpeaker,
} from '../../functions/game';

export const principal = createNpc(
  'principal',
  'principal Name',
  'Principal',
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
            window.getGame().npcs.principal.interactions.examine.actions[0]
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
            window.getGame().npcs.principal.interactions.investigate.actions[0]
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
            window.getGame().npcs.principal.interactions.chat.actions[0].message
          );
        },
        () => true
      ),
    ]),
  },
  {
    sunday: {
      am: 'highSchool',
      pm: 'highSchool',
    },
    monday: {
      am: 'highSchool',
      pm: 'highSchool',
    },
    tuesday: {
      am: 'highSchool',
      pm: 'highSchool',
    },
    wednesday: {
      am: 'highSchool',
      pm: 'highSchool',
    },
    thursday: {
      am: 'highSchool',
      pm: 'highSchool',
    },
    friday: {
      am: 'highSchool',
      pm: 'highSchool',
    },
    saturday: {
      am: 'highSchool',
      pm: 'highSchool',
    },
  }
);
