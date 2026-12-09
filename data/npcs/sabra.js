import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  handleMsgUI,
  passTime,
} from '../../functions/game';

export const sabra = createNpc(
  'sabra',
  'Sabra',
  'Girl with Visor',
  '',
  '',
  { have_met: false },
  'You see Sabra.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: '',
          },
        ],
        () => {
          handleMsgUI('npcs', 'sabra', 'examine', 0);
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
          handleMsgUI('npcs', 'sabra', 'investigate', 0);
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
          handleMsgUI('npcs', 'sabra', 'chat', 0);
        },
        () => true
      ),
    ]),
  },
  {
    sunday: {
      am: 'sabra_house',
      pm: 'church',
    },
    monday: {
      am: 'highSchool',
      pm: 'sabra_house',
    },
    tuesday: {
      am: 'highSchool',
      pm: 'sabra_house',
    },
    wednesday: {
      am: 'highSchool',
      pm: 'sabra_house',
    },
    thursday: {
      am: 'highSchool',
      pm: 'sabra_house',
    },
    friday: {
      am: 'highSchool',
      pm: 'sabra_house',
    },
    saturday: {
      am: 'sabra_house',
      pm: 'sabra_house',
    },
  }
);
