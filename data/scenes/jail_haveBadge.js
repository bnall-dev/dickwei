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

export const jail_haveBadge = [
  createMessage('Your badge!', () => {
    setNpcImg('player');
    setSpeaker('player');
  }),
  createMessage(
    '"I\'m Special Operative Richard Wei, here on behalf of The Agency!"'
  ),
  createMessage(
    "\"I'll need to speak with the town's sheriff regarding this morning's incident.\"",
    () => {
      setNpcImg('drew');
      setSpeaker('');
      passTime(10);
    }
  ),
  createMessage(
    'The deputy furrows his brow and snatches your badge from your hand and scrutinizes it deeply before laughing and tossing it back.',
    () => {
      setSpeaker('drew');
    }
  ),
  createMessage(
    "Ahahaha! Says your name really is 'Dick!' Bahaha It suits you!"
  ),
  createMessage(
    '"Hmm... Nobody told me anything about any \'Special Operatives\' getting involved..."'
  ),
  createMessage(
    '"Well... I guess we better wait for the Sheriff to arrive to verify all this... He should be returning any minute."',
    () => {
      setSpeaker('');
      setNpcImg('');
      passTime(10);
    }
  ),
  createMessage(
    "As he says this, you hear the front door open behind you and an older man in a sheriff's uniform enters.",
    () => {
      setNpcImg('drew');
      setSpeaker('drew');
    }
  ),
  createMessage('"Sheriff Hayter!"', () => {
    setNpcImg(''), setSpeaker('');
    passTime(10);
  }),
  createMessage(
    'You notice the Sheriff sigh softly as he sets down his belongings.',
    () => {
      setNpcImg('sheriff');
      setSpeaker('sheriff');
    }
  ),
  createMessage('"Yes, what is it, Drew?"', () => {
    setSpeaker('drew');
    setNpcImg('drew');
  }),
  createMessage(
    '"Sheriff, this man claims to be from The Agency, here about... what happened this morning... is he serious??"',
    () => {
      setSpeaker('');
      setNpcImg('player');
      passTime(10);
    }
  ),
  createMessage('You present your badge as you reach for a handshake.', () => {
    setMessage(meeting_sheriff);
    setChoiceUIActive(false);
    setMessageActive(true);
  }),
];
