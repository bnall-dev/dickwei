import {
  setMessage,
  setMessageActive,
  setChoiceUIActive,
  setNpcImg,
  setSpeaker,
  passTime,
  createMessage,
} from '../../functions/game';
import { jail_no_badge } from './jail_no_badge';
import { jail_has_badge } from './jail_has_badge';

export const jail_first_go = [
  createMessage(
    'As you reach for the knob, the door swings open, a man rushes out, colliding with you and sending his coffee splashing onto himself.',
    () => {
      passTime(10);
    }
  ),
  createMessage(
    'The man, a deputy by his uniform, wrings coffee from his jacket in frustration before turning his attention to you.',
    () => {
      setSpeaker('drew');
    }
  ),
  createMessage('"What the hell is wrong with you?!"', () => {
    setNpcImg('player');
    setSpeaker('player');
  }),
  createMessage('"Hey man, watch the suit!"', () => {
    setNpcImg('drew');
    setSpeaker('');
    passTime(10);
  }),
  createMessage(
    'The deputy steps forward and jams a gloved finger at your chest.',
    () => {
      setSpeaker('drew');
    }
  ),
  createMessage(
    '"Listen up, buddy! You\'ve got five seconds to explain who you are, trying to break into the jail, before I throw you in there myself!"'
  ),
  createMessage('"... And put out that cigarette!"', () => {
    setSpeaker('');
    passTime(10);
  }),
  createMessage(
    "You get the sense that he, too, is a man of action. You savor the moment, slipping your hand into your jacket's inner pocket to pull out...",
    () => {
      setChoiceUIActive(false);
      setMessageActive(true);
      passTime(10);
      setMessage(
        window.getGame().player.inventory.includes('player_badge')
          ? jail_has_badge
          : jail_no_badge
      );
    }
  ),
];
