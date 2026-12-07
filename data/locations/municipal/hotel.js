import { createLocation, handleMsgUI } from '../../locations';

import {
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setMessageActive,
  setSpeaker,
  setToolsUIActive,
  setNpcImg,
  setInteractionUIActive,
  setMessage,
  setChoiceUIActive,
  createMessage,
  meetNpc,
  playerGetItem,
  completeSubquest,
} from '../../../functions/game';

export const hotel = createLocation(
  'hotel',
  'The Cascadian Grande',
  ['municipal_district'],
  {},
  {
    municipal_district:
      'The hotel resort overlooks a waterfall where the river empties into the lake below. The front door leads into the lobby.',
  },
  'You are in the lobby of the Cascadian Grande Hotel.',
  [
    createAction(
      [
        {
          text: 'You enter the hotel lobby. No one seems to be present at the concierge desk.',
          func: () => {
            setNpcImg('player');
            setSpeaker('player');
          },
        },
        {
          text: '"It\'s a nice place, but I doubt we\'ll need a room."',
          func: () => {
            setNpcImg('');
            setSpeaker('');
            setInteractionUIActive(true);
            setToolsUIActive(true);
            setMessageActive(false);
            setChoiceUIActive(false);
            setMessage([
              {
                text: window.getGame().locations[
                  window.getGame().player.location
                ].displayText,
              },
            ]);
          },
        },
      ],
      () => window.getGame().npcs.concierge.location != 'hotel',
      () => {
        setInteractionUIActive(false);
        setToolsUIActive(false);
        setMessageActive(true);
        setPlayerLocation('hotel');
        setBackgroundImg('hotel');
        passTime(180);
      }
    ),
    createAction(
      [
        createMessage(
          'As you enter the lobby, you approach the concierge desk, where stands an old man.',
          () => {
            setNpcImg('player');
            setSpeaker('player');
          }
        ),
        createMessage('"Good morning, good sir!"'),
        createMessage(
          '"Word is, this is the finest lodging for miles and I\'m here to confirm it for myself. I..."',
          () => {
            setNpcImg('concierge');
            setSpeaker('concierge');
          }
        ),
        createMessage('"..."', () => {
          setSpeaker('');
        }),
        createMessage(
          "You realize that the concierge doesn't seem to have even noticed you."
        ),
        createMessage(
          'He stares ahead with glazed eyes behind his spectacles and a serene smile.',
          () => {
            setSpeaker('player');
            setNpcImg('player');
          }
        ),
        createMessage(
          '"You alright there, old timer? You\'re looking a bit... vacant. Heh."',
          () => {
            setSpeaker('');
            setNpcImg('');
          }
        ),
        createMessage(
          "You snap your fingers in the concierge's face, to no avail, when you notice the music playing in the lobby."
        ),
        createMessage(
          'The melody and tempo are uncanny and almost discordant, yet strangely entrancing.',
          () => {
            setNpcImg('player');
            setSpeaker('player');
          }
        ),
        createMessage(
          '"Now that\'s a tune... Oddly catchy... but it gives me the shivers."',
          () => {
            setNpcImg('concierge'), setSpeaker('concierge');
          }
        ),
        createMessage('"She is not yet departed."', () => {
          setSpeaker('');
        }),
        createMessage(
          'The concierge has turned his head toward you and his eyes stare into your soul.',
          () => {
            setSpeaker('concierge');
          }
        ),
        createMessage('"These halls have eyes, Dick."', () => {
          setNpcImg('player');
          setSpeaker('player');
        }),
        createMessage('"What\'s that?!"', () => {
          setNpcImg('');
          setSpeaker('');
        }),
        createMessage(
          'You feel locked in the moment, vaguely aware that the strange song has ended and the lobby is silent.'
        ),
        createMessage(
          'You blink and the next song begins, an unremarkable smooth jazz track.',
          () => {
            setNpcImg('concierge');
          }
        ),
        createMessage(
          'The concierge is still looking at you, but his eyes have returned to their sleepily serene state and he smiles warmly.',
          () => {
            setSpeaker('concierge');
          }
        ),
        createMessage(
          '"Welcome to the Cascadian Grande Hotel, sir. Would you like a room, sir?"',
          () => {
            setSpeaker('');
          }
        ),
        createMessage(
          'His voice is much softer, somehow simultaneously jolly and morose.',
          () => {
            setSpeaker('player');
            setNpcImg('player');
          }
        ),
        createMessage(
          '"Uh... well, yes. Sir, did someone from the Sheriff\'s Station already come by here?"',
          () => {
            setNpcImg('concierge');
            setSpeaker('concierge');
          }
        ),
        createMessage('"How many in your party, sir?"', () => {
          setNpcImg('player');
          setSpeaker('player');
        }),
        createMessage('"Uh... just me. Sir, the Sheriff?"', () => {
          setNpcImg('concierge');
          setSpeaker('concierge');
        }),
        createMessage(
          '"Yes sir, I know the Sheriff! He was just here to say hello to the owners and some of the guests."',
          () => {
            setNpcImg('player');
            setSpeaker('player');
          }
        ),
        createMessage(
          '"Sir, I\'m Special Operative Richard Wei. It sounds like the Sheriff mentioned I\'d be coming in?"',
          () => {
            setNpcImg('concierge');
            setSpeaker('concierge');
          }
        ),
        createMessage(
          '"Oh, no sir, I don\'t believe we\'ve met. Daniel Halloran at your service, sir! But most folks call me Danny."',
          () => {
            meetNpc('concierge');
          }
        ),
        createMessage('"Are you here on vacation, sir?"', () => {
          setNpcImg('player');
          setSpeaker('player');
        }),
        createMessage(
          '"Yeah... I\'m on a trip to nowhere and getting there fast... Sir, do you think I could just get my key?"',
          () => {
            setNpcImg('concierge');
            setSpeaker('concierge');
          }
        ),
        createMessage(
          '"Yes sir, I had your key set aside! The Sheriff said a man would be coming by. The room is available as long as you need. The elevator will take you up."',
          () => {
            setNpcImg('player');
            setSpeaker('player');
          }
        ),
        createMessage('"... Thank you, Danny. I\'ll... be seeing you."', () => {
          setSpeaker('');
          setNpcImg('concierge');
        }),
        createMessage(
          'Danny gives you an enthusiastic salute and returns to manning his post, staring ahead serenely.',
          () => {
            setSpeaker('player');
            setNpcImg('player');
          }
        ),
        createMessage(
          '"Sweet guy but geez... Don\'t think we\'ll get much out of that one. Well, better check out the digs."',
          () => {
            setPlayerLocation('hotel');
            playerGetItem('hotel_keycard');
            setSpeaker('');
            setNpcImg('');
            completeSubquest('town_hall_meeting', 'hotel_checkin');
          }
        ),
        createMessage('*Obtained Hotel Keycard*'),
        createMessage('*Dossier Updated*', () => {
          setChoiceUIActive(false);
          setInteractionUIActive(true);
          setToolsUIActive(true);
        }),
      ],
      () =>
        window.getGame().quests.town_hall_meeting.subquests.hotel_checkin
          .active,
      () => {
        setNpcImg('concierge');
        setPlayerLocation('hotel');
        setBackgroundImg('hotel');
        passTime(180);
      }
    ),
    createAction(
      [
        {
          text: 'You enter the Hotel.',
        },
      ],
      () => true,
      () => {
        handleMsgUI();
        setPlayerLocation('hotel');
        setBackgroundImg('hotel');
        passTime(180);
      }
    ),
  ]
);
