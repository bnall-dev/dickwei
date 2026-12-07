import {
  setMessage,
  setMessageActive,
  setChoiceUIActive,
  setNpcImg,
  setSpeaker,
  passTime,
  createMessage,
} from '../../functions/game';

import { meeting_sheriff } from './meeting_sheriff';

export const sheriff_station_have_badge = [
  createMessage(
    "As you enter the Sheriff's station, you can hear the deputy from earlier talking to someone.",
    () => {
      setSpeaker('drew');
    }
  ),
  createMessage(
    '"...and there are ashes all over the floor beca-- Oh great, and now he\'s back!"',
    () => {
      setNpcImg('drew');
    }
  ),
  createMessage('"That\'s it, you! Hands behind your back!"', () => {
    setNpcImg('sheriff');
    setSpeaker('sheriff');
  }),
  createMessage('"Settle down, Drew."', () => {
    setSpeaker('');
    passTime(10);
  }),
  createMessage(
    "An older man in a sheriff's uniform approaches from behind the deputy, placing a hand on his shoulder. The deputy huffs, but immediately ceases his attempt to restrain you.",
    () => {
      setNpcImg('player');
      setSpeaker('player');
      passTime(10);
    }
  ),
  createMessage(
    'You seize the moment and present your badge with a flourish as you reach for a handshake.',
    () => {
      setMessage(meeting_sheriff);
      setChoiceUIActive(false);
      setMessageActive(true);
    }
  ),
];
