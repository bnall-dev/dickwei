import { locationDataInit } from './locations';
import { objectDataInit } from './objects';
import { itemDataInit } from './items';
import { npcDataInit } from './npcs';
import { questDataInit } from './quests';
import { documentsDataInit } from './documents';

import { startNewGame, loadGame } from '../../functions/game';

function playerDataInit() {
  return {
    location: 'outskirts',
    contacts: [],
    inventory: [
      'dossier',
      'player_phone',
      'player_gun',
      'cigarettes_open',
      'bone_ring',
    ],
    cigs: 19,
    currentCig: 1440,
    dollars: 20,
    cents: 65,
  };
}

export async function initGame() {
  // Wait for all game data to finish initializing
  const [locations, objects, items, npcs, quests, documents] =
    await Promise.all([
      locationDataInit(),
      objectDataInit(),
      itemDataInit(),
      npcDataInit(),
      questDataInit(),
      documentsDataInit(),
    ]);

  // Construct the game state after the data is ready
  return {
    player: playerDataInit(),

    locations,
    objects,
    items,
    npcs,
    quests,
    documents,

    currentObj: locations.outskirts,

    displayText: 'Dick Wei',
    message: [{ text: 'Dick Wei' }],
    messageIndex: 0,
    messageActive: false,
    sceneActive: true,
    cancelUIActive: true,
    devUIActive: false,

    backgroundImage: 'title',
    npcImage: '',
    speaker: '',
    speakerName: '',

    interaction: [
      {
        text: 'New Game',
        actions: [
          {
            message: [{ text: '' }],
            func: () => {
              startNewGame();
            },
            condition: () => true,
          },
        ],
      },
      {
        text: 'Load Game',
        actions: [
          {
            message: [{ text: '' }],
            func: () => {
              loadGame();
            },
            condition: () => true,
          },
        ],
      },
    ],

    headerActive: false,
    choiceUIActive: true,
    interactionUIActive: false,
    toolsUIActive: false,
    inventoryUIActive: false,
    dossierUIActive: false,

    dossModule: 'main',
    phoneUIActive: false,

    weekDays: {
      sunday: {
        name: 'Sunday',
        abbrev: 'SUN',
        day: 1,
      },
      monday: {
        name: 'Monday',
        abbrev: 'MON',
        day: 2,
      },
      tuesday: {
        name: 'Tuesday',
        abbrev: 'TUE',
        day: 3,
      },
      wednesday: {
        name: 'Wednesday',
        abbrev: 'WED',
        day: 4,
      },
      thursday: {
        name: 'Thursday',
        abbrev: 'THU',
        day: 5,
      },
      friday: {
        name: 'Friday',
        abbrev: 'FRI',
        day: 6,
      },
      saturday: {
        name: 'Saturday',
        abbrev: 'SAT',
        day: 0,
      },
    },

    day: 1,
    dayTime: 'am',
    music: 'spooky',
  };
}
