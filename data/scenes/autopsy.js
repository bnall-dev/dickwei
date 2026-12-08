import {
  meetNpc,
  setNpcImg,
  setSpeaker,
  setBackgroundImg,
  passTime,
  examineBody,
  createMessage,
  setCancelUI,
  setMusic
} from '../../functions/game';

export const autopsy = [
  createMessage(
    'As you step into the lobby, the Sheriff catches your attention and waves you over.',
    () => {
      setNpcImg('drew');
      setSpeaker('drew');
    }
  ),
  createMessage(
    "\"Oh for God's sake, sir! He's doing it in a hospital! It's indecent!\"",
    () => {
      setNpcImg('sheriff');
      setSpeaker('sheriff');
    }
  ),
  createMessage(
    '"Drew, I can\'t say I like it either, but I understand these Agency men have their way of doing things. Now no more of that."',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage('"Sheriff. Deputy Drew."', () => {
    setNpcImg('drew');
    setSpeaker('');
    passTime(10);
  }),
  createMessage('Deputy Drew looks at you in disgust.', () => {
    setNpcImg('sheriff');
    setSpeaker('sheriff');
  }),
  createMessage(
    '"Special Operative Wei, this is Dr. Devon Trey, the Head Physician here at the Hospital."',
    () => {
      setNpcImg('doctor');
      setSpeaker('doctor');
    }
  ),
  createMessage(
    '"Pleased to make your acquaintance. I\'m also the coroner, though it\'s not a role I have to serve often."',
    () => {
      meetNpc('doctor');
      setNpcImg('sheriff');
      setSpeaker('sheriff');
    }
  ),
  createMessage('"Well, Doc, shall we get to it?"', () => {
    setNpcImg('doctor');
    setSpeaker('doctor');
  }),
  createMessage('"Yes, you can follow me this way down to the morgue."', () => {
    setNpcImg('');
    setSpeaker('');
    passTime(60);
  }),
  createMessage(
    'Dr. Trey waves a card on a lanyard near the scanner by the door to the morgue. As you follow him down the stairs, you notice that the Sheriff and Deputy hang back for a moment.',
    () => {
      setBackgroundImg('morgue');
      passTime(120);
      setMusic('outskirts');
    }
  ),
  createMessage(
    'You shiver as the temperature plummets and follow the doctor to a curtained off area.',
    () => {
      passTime(120);
    }
  ),
  createMessage(
    'The Sheriff joins you shortly, but Deputy Drew seems to have remained upstairs.',
    () => {
      setBackgroundImg('corpse');
      passTime(120);
    }
  ),
  createMessage(
    'Holding a clipboard, the doctor draws back the curtain to reveal a shrouded figure laid upon an examination table.',
    () => {
      setNpcImg('doctor');
      setSpeaker('doctor');
    }
  ),
  createMessage('"Her name is Grace Orlean."'),
  createMessage(
    '"Eighteen years old. Born and raised here and as far as I know, she never spent more than a few months away."',
    () => {
      setNpcImg('sheriff');
      setSpeaker('sheriff');
    }
  ),
  createMessage('"Near everyone in town knew her."', () => {
    setNpcImg('player');
    setSpeaker('player');
  }),
  createMessage('"Family?"', () => {
    setNpcImg('doctor');
    setSpeaker('doctor');
  }),
  createMessage(
    '"Her parents live here in town. She was still in school. They identified the body early this morning."',
    () => {
      setNpcImg('sheriff');
      setSpeaker('sheriff');
    }
  ),
  createMessage(
    '"Neither of them are handling it very well. We\'ll want to meet with them after they\'ve had some time to process."',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage('"Ever any trouble with the law? Wrong crowd?"', () => {
    setNpcImg('sheriff');
    setSpeaker('sheriff');
  }),
  createMessage(
    '"Never. She was a good girl. Very involved in the community, always helping out with things at her school and church. Heck, she was last year\'s Miss GoodWood!"',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage('"Quite the reputation."', () => {
    setNpcImg('doctor');
    setSpeaker('doctor');
  }),
  createMessage(
    '"The body was recovered shortly after sunrise. There\'s considerable bruising, some abrasions, but nothing that immediately tells us what happened..."',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage('"Cause of death, undetermined..."', () => {
    setNpcImg('doctor');
    setSpeaker('doctor');
  }),
  createMessage(
    '"There are indications of asphyxiation, but I haven\'t ruled out other possibilities. I\'ll need more time."',
    () => {
      setNpcImg('sheriff');
      setSpeaker('sheriff');
    }
  ),
  createMessage(
    '"She was found at the edge of Splitwood Lake, down in the Industrial District. We searched the surrounding area, but nothing turned up."',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage(
    '"Doctor, I\'d like to take a look at the body myself."',
    () => {
      setNpcImg('doctor');
      setSpeaker('doctor');
    }
  ),
  createMessage('"Uh, yes... Go ahead."', () => {
    setCancelUI(false);
    examineBody([]);
  }),
];
