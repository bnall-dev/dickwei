import { createObject } from '../objects';

import {
  createInteraction,
  createAction,
  handleMsgUI,
  passTime,
  setChoiceUIActive,
  setMessageActive,
  createMessage,
  setNpcImg,
  setBackgroundImg,
  setSpeaker,
  setMessage,
  resetMessageIndex,
  triggerFlag,
  setInteractionUIActive,
  setToolsUIActive,
  setCancelUI,
} from '../../functions/game';

export function handleRestChoice() {
  setNpcImg('');
  setSpeaker('');
  setMessage([createMessage('What do you do?')]);
  setCancelUI(false);
  window.setGame(prev => ({
    ...prev,
    interaction: [
      createInteraction(
        'Rest Until ' +
          (window.getGame().dayTime == 'am' ? 'Evening' : 'Tomorrow'),
        [
          createAction(
            [
              createMessage(
                'You rest until ' +
                  (window.getGame().dayTime == 'am'
                    ? 'evening.'
                    : `the next morning. It is ${
                        Object.values(window.getGame().weekDays)[
                          window.getGame().day % 7
                        ].name
                      }, day ${window.getGame().day +
                        1} of your investigation.`),
                () => {
                  setCancelUI(true);
                  setBackgroundImg('hotel_elevator_int');
                  window.setGame(prev => ({
                    ...prev,
                    player: {
                      ...prev.player,
                      cigs: 20,
                      currentCig: 0,
                    },
                  }));
                }
              ),

              createMessage(
                'You grab a fresh pack of smokes and head downstairs to the lobby.',
                () => {
                  setChoiceUIActive(false);
                  setInteractionUIActive(true);
                  setToolsUIActive(true);
                  setBackgroundImg('hotel');
                  resetMessageIndex();

                  setMessage([
                    createMessage(window.getGame().locations.hotel.displayText),
                  ]);
                }
              ),
            ],
            () => true,
            () => {
              window.setGame(prev => ({
                ...prev,
                day: prev.dayTime == 'am' ? prev.day : prev.day + 1,
                dayTime: prev.dayTime == 'am' ? 'pm' : 'am',
              }));
            }
          ),
        ]
      ),

      createInteraction('Continue Investigation', [
        createAction(
          [
            createMessage('You head back downstairs to the lobby.', () => {
              setChoiceUIActive(false);
              setInteractionUIActive(true);
              setToolsUIActive(true);
              setBackgroundImg('hotel');
              resetMessageIndex();

              setMessage([
                createMessage(window.getGame().locations.hotel.displayText),
              ]);
            }),
          ],
          () => true,
          () => {
            setCancelUI(true);
            setBackgroundImg('hotel_elevator_int');
          }
        ),
      ]),
    ],
  }));
}

export const hotel_elevator = createObject(
  'hotel_elevator',
  'Elevator',
  'hotel',
  { firstUse: false },
  'The doors are closed.',

  // Examine Actions
  [
    createAction(
      [
        {
          text:
            'There is an electronic scanner near the button that calls the carriage down.',
        },
      ],
      () => true,
      () => {
        passTime(30);
      }
    ),
  ],

  // Use Actions
  [
    createAction(
      [
        {
          text:
            "Pressing the button doesn't seem to do anything. It's probably restricted to guest use.",
        },
      ],
      () => !window.getGame().player.inventory.includes('hotel_keycard'),
      () => {
        passTime(30);
      }
    ),

    createAction(
      [
        createMessage(
          'The scanner beeps and you press the button. Not long after, the carriage arrives and you step in.',
          () => {
            setCancelUI(false);
            window.setGame(prev => ({
              ...prev,
              interaction: [
                createInteraction('Your Room', [
                  createAction(
                    [
                      createMessage(
                        'You press the button and the carriage hums into motion for a while. The doors open directly into your room.',
                        () => {
                          if (
                            !window.getGame().objects.hotel_elevator.flags
                              .firstUse
                          ) {
                            setNpcImg('player');
                            setSpeaker('player');

                            setMessage([
                              createMessage(
                                '"Aw sweet, a suite! The Sheriff must have hooked this up, what a guy!"'
                              ),

                              createMessage(
                                '"I can come up here to relax and restock or kill some time."'
                              ),

                              createMessage(
                                '"Speaking of which, do I want to take a break until time for the Town Hall meeting? Or explore a bit more...?"',
                                () => {
                                  triggerFlag(
                                    'objects',
                                    'hotel_elevator',
                                    'firstUse',
                                    true
                                  );

                                  handleRestChoice();
                                }
                              ),
                            ]);

                            resetMessageIndex();
                            setChoiceUIActive(false);
                            setMessageActive(true);
                          } else {
                            handleRestChoice();
                          }
                        }
                      ),
                    ],

                    () => true,

                    () => {
                      setCancelUI(true);
                      setBackgroundImg('player_room');
                    }
                  ),
                ]),
                createInteraction('Cancel', [
                  createAction(
                    [],
                    () => true,
                    () => {
                      setBackgroundImg('hotel_elevator');
                      setMessage([
                        createMessage('You exit the elevator.', () => {
                          setMessageActive(false);
                          setChoiceUIActive(true);
                        }),
                        createMessage(
                          window.getGame().objects.hotel_elevator.interactText
                        ),
                      ]);
                      setCancelUI(true);
                      window.setGame(prev => ({
                        ...prev,
                        interaction: [
                          prev.objects.hotel_elevator.interactions.examine,
                          prev.objects.hotel_elevator.interactions.use,
                        ],
                      }));
                    }
                  ),
                ]),
              ],
            }));

            setChoiceUIActive(true);
            setMessageActive(false);

            setBackgroundImg('hotel_elevator_int');
          }
        ),

        {
          text:
            'There is a keypad with a selection of destinations. Where do you go?',
        },
      ],

      () => window.getGame().player.inventory.includes('hotel_keycard')
    ),
  ]
);
