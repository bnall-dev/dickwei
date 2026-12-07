import {
  setMessage,
  setChoiceUIActive,
  setNpcImg,
  setSpeaker,
  setInteractionUIActive,
  setToolsUIActive,
  passTime,
  createMessage,
} from '../../functions/game';

export const jail_no_badge = [
  createMessage('... Nothing!?'),
  createMessage(
    "You see your empty hand held out limply in the reflection in the deputy's sunglasses. His expression doesn't change but you feel a rise in tension.",
    () => {
      setNpcImg('player');
      passTime(10);
    }
  ),
  createMessage(
    'You swiftly regain your composure and snap your fingers into the shape of a gun.',
    () => {
      setSpeaker('player');
    }
  ),
  createMessage(
    '"I\'m Special Operative Richard Wei, here on behalf of The Agency!"'
  ),
  createMessage(
    '"I appear to have misplaced my credentials for the moment, but I\'m sure we can get that cleared up if you\'ll just direct me to your superior..."',
    () => {
      setSpeaker('');
      setNpcImg('drew');
      passTime(10);
    }
  ),
  createMessage(
    'The deputy seems to process this information and then steps very close to you, tapping a silver badge pinned to his jacket, which still drips the remains of the coffee.',
    () => {
      setSpeaker('drew');
    }
  ),
  createMessage(
    "\"You see this here, 'Dick'? This makes me the only authority you need to concern yourself with. And nobody told me anything about any 'Special Operative' getting involved in our town.\""
  ),
  createMessage(
    '"So if you can\'t show me some ID, I think you\'d best go back to wherever it is you came from."',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage("\"... Um, that's 'Richard'.\""),
  createMessage("\"... Actually, it's 'Special Operative Wei'!\"", () => {
    setNpcImg('drew');
    setSpeaker('drew');
  }),
  createMessage("\"It's time for you to leave, 'Dick'.\"", () => {
    setSpeaker('');
    setNpcImg('');
    passTime(10);
  }),
  createMessage('*Dossier Updated*', () => {
    setChoiceUIActive(false);
    setInteractionUIActive(true);
    setToolsUIActive(true);
    setMessage([
      {
        text: window.getGame().locations[window.getGame().player.location]
          .displayText,
      },
    ]);
    window.setGame((prev) => ({
      ...prev,
      quests: {
        ...prev.quests,
        report_for_duty: {
          ...prev.quests.report_for_duty,
          subquests: {
            ...prev.quests.report_for_duty.subquests,
            convince_drew: {
              ...prev.quests.report_for_duty.subquests.convince_drew,
              active: true,
            },
          },
        },
      },
      npcs: {
        ...prev.npcs,
        drew: {
          ...prev.npcs.drew,
          specialLocation: '',
        },
      },
    }));
  }),
];
