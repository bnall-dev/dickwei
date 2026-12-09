import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  handleMsgUI,
  passTime,
  setSpeaker,
} from '../../functions/game';

export const old_woman = createNpc(
  'old_woman',
  'Old Woman',
  'Old Woman',
  '_municipalDistrict',
  '',
  { have_met: false },
  'An old woman putters down the sidewalk.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [{ text: 'She uses a walker with tennis balls fixed to its feet.' }],
        () => {
          handleMsgUI('npcs', 'old_woman', 'examine', 0);
          passTime(30);
        },
        () => true
      ),
    ]),
    investigate: createInteraction('Investigate', [
      createAction(
        [
          {
            text: '"It\'s just terrible... that poor girl..."',
            func: () => {
              setSpeaker('');
            },
          },
        ],
        () => {
          handleMsgUI('npcs', 'old_woman', 'investigate', 0);
          passTime(10);
          setSpeaker('old_woman');
        },
        () => true
      ),
    ]),
    chat: createInteraction('Chat', [
      createAction(
        [
          {
            text: '"You really shouldn\'t smoke, dear. It will rob you of your looks!"',
            func: () => {
              setSpeaker('');
            },
          },
        ],
        () => {
          handleMsgUI('npcs', 'old_woman', 'chat', 0);
          setSpeaker('old_woman');
          passTime(10);
        },
        () => true
      ),
    ]),
  },
  {
    sunday: {
      am: '_municipalDistrict',
      pm: '_municipalDistrict',
    },
    monday: {
      am: '_municipalDistrict',
      pm: '_municipalDistrict',
    },
    tuesday: {
      am: '_municipalDistrict',
      pm: '_municipalDistrict',
    },
    wednesday: {
      am: '_municipalDistrict',
      pm: '_municipalDistrict',
    },
    thursday: {
      am: '_municipalDistrict',
      pm: '_municipalDistrict',
    },
    friday: {
      am: '_municipalDistrict',
      pm: '_municipalDistrict',
    },
    saturday: {
      am: '_municipalDistrict',
      pm: '_municipalDistrict',
    },
  }
);
