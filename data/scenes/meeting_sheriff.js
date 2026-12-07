import {
  triggerFlag,
  meetNpc,
  setMessage,
  setChoiceUIActive,
  setNpcImg,
  setSpeaker,
  setInteractionUIActive,
  setToolsUIActive,
  setNpcLocation,
  completeQuest,
  addQuest,
  passTime,
  createMessage,
} from '../../functions/game';

export const meeting_sheriff = [
  createMessage('"Special Operative Richard Wei, sir."', () => {
    setSpeaker('');
    setNpcImg('sheriff');
    passTime(10);
  }),
  createMessage(
    'The Sheriff barely glances at your badge before firmly shaking your hand with a weary smile.',
    () => {
      setSpeaker('sheriff');
    }
  ),
  createMessage(
    '"Ah yes, so you\'re the one they sent. Dave Hayter, Sheriff of GoodWood. We appreciate your being here so urgently."',
    () => {
      setSpeaker('drew');
      setNpcImg('drew');
      meetNpc('sheriff');
    }
  ),
  createMessage('"Hmph!"', () => {
    setSpeaker('sheriff');
    setNpcImg('sheriff');
  }),
  createMessage(
    '"Drew... mind your manners. You\'ll have to pardon Deputy Bernard, Operative Wei. I may have neglected to inform him of your arrival. He can be... protective of our little jurisdiction."',
    () => {
      setNpcImg('player');
      setSpeaker('player');
      meetNpc('drew');
    }
  ),
  createMessage(
    "\"Heh. Nice to meet ya, 'Drew.' I promise I'm not here to step on anybody's toes.\"",
    () => {
      setNpcImg('drew');
      setSpeaker('drew');
    }
  ),
  createMessage('"That\'s Deputy Bernard!!"', () => {
    setSpeaker('player');
    setNpcImg('player');
  }),
  createMessage(
    '"Sheriff, I\'d like to get to business immediately. I\'ve reviewed your initial report and understand that the autopsy has yet to be performed?"',
    () => {
      setNpcImg('sheriff');
      setSpeaker('sheriff');
    }
  ),
  createMessage(
    '"That\'s correct. I\'ve informed Dr. Trey at the hospital that you would be joining us. We should head there immediately."'
  ),
  createMessage(
    '"Drew and I will have to meet you there. I imagine you\'d prefer you own vehicle to the back of a squad car."',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage(
    '"Ehh... Yes, about my vehicle... I had a bit of a hiccup as I was getting into town and had to walk the rest of the way..."',
    () => {
      setNpcImg('drew');
      setSpeaker('drew');
    }
  ),
  createMessage(
    `"That was *your* car?! Little Mike said that heap was smashed like a can!"`
  ),
  createMessage('"Bahaha!! Some hiccup! What were you drunk?"', () => {
    setNpcImg('sheriff');
    setSpeaker('sheriff');
  }),
  createMessage(
    '"That was some wreck by the sound of it... A truck driver called it in not long before you came in."'
  ),
  createMessage(
    '"Our local mechanic was sent to tow it to the gas station in the Residential District."',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage(
    "\"I appreciate that Sheriff. In the meantime, I'm perfectly content performing my investigation on foot. The town isn't that big and it's best I learn my way around.\"",
    () => {
      setNpcImg('sheriff');
      setSpeaker('sheriff');
    }
  ),
  createMessage(
    '"Fair enough. Drew and I will go on ahead. The Hospital isn\'t far. It\'s here in the Municipal District."',
    () => {
      setNpcImg('');
      setSpeaker('');
      passTime(60);
    }
  ),
  createMessage(
    'The Sheriff and Deputy head out the door and you hear the squad car pull away.'
  ),
  createMessage('*Dossier Updated*', () => {
    setInteractionUIActive(true);
    setToolsUIActive(true);
    setChoiceUIActive(false);
    passTime(60);
    setMessage([
      {
        text: window.getGame().locations[window.getGame().player.location]
          .displayText,
      },
    ]);
    setNpcLocation('sheriff', 'hospital');
    setNpcLocation('drew', 'hospital');
    triggerFlag('locations', 'sheriffs_station', 'player_needs_badge', false);
    triggerFlag('locations', 'jail', 'first_go', true);
    completeQuest('report_for_duty');
    addQuest('autopsy');
  }),
];
