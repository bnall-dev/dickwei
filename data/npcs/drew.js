import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  handleMsgUI,
  passTime,
  setSpeaker,
} from '../../functions/game';

export const drew = createNpc(
  'drew',
  'Deputy Drew',
  'Angry Deputy',
  '',
  'jail',
  {
    have_met: false,
  },
  'You see the deputy.',
  {
    examine: createInteraction('Examine', [
      createAction(
        [
          {
            text: "He is a lanky man wearing a deputy's uniform under a leather bomber jacket. Even with his dark sunglasses, you can sense him staring at you with suspicion.",
          },
        ],
        () => {
          handleMsgUI('npcs', 'drew', 'examine', 0);
          passTime(30);
        },
        () => true
      ),
    ]),
    investigate: createInteraction('Investigate', [
      createAction(
        [
          {
            text: ' "Are you trying to get jammed up? If you can\'t prove who you are, get out of here!"',
            func: () => {
              setSpeaker('');
            },
          },
        ],
        () => {
          handleMsgUI('npcs', 'drew', 'investigate', 0);
          setSpeaker('drew');
          passTime(10);
        },
        () =>
          window.getGame().player.inventory.includes('player_badge') == false
      ),
      createAction(
        [
          {
            text: '"What do you want?"',
          },
        ],
        () => {
          handleMsgUI('npcs', 'drew', 'investigate', 1);
          passTime(10);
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
          handleMsgUI('npcs', 'drew', 'chat', 0);
          passTime(10);
        },
        () => true
      ),
    ]),
  },
  {
    sunday: {
      am: 'sheriffsStation',
      pm: 'drews_house',
    },
    monday: {
      am: 'sheriffsStation',
      pm: 'drews_house',
    },
    tuesday: {
      am: 'sheriffsStation',
      pm: 'drews_house',
    },
    wednesday: {
      am: 'sheriffsStation',
      pm: 'drews_house',
    },
    thursday: {
      am: 'sheriffsStation',
      pm: 'drews_house',
    },
    friday: {
      am: 'sheriffsStation',
      pm: 'drews_house',
    },
    saturday: {
      am: 'sheriffsStation',
      pm: 'drews_house',
    },
  }
);
