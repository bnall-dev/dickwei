import {
  setPlayerLocation,
  createAction,
  createInteraction,
  passTime,
  setMessageActive,
  setInteractionUIActive,
  setBackgroundImg,
  setToolsUIActive,
} from '../../functions/game';

import { outskirts } from './locations/municipal/outskirts';
import { municipal_district } from './locations/municipal/municipal_district';
import { town_hall } from './locations/municipal/town_hall';
import { mayors_office } from './locations/municipal/mayors_office';
import { sheriffs_station } from './locations/municipal/sheriffs_station';
import { jail } from './locations/municipal/jail';
import { hospital } from './locations/municipal/hospital';
import { high_school } from './locations/residential/high_school';
import { morgue } from './locations/municipal/morgue';

import { residential_district } from './locations/residential/residential_district';
import { hotel } from './locations/municipal/hotel';
import { player_room } from './locations/residential/player_room';
import { suburban_neighborhood } from './locations/residential/suburban_neighborhood';
import { gwens_house } from './locations/residential/gwens_house';
import { gas_station } from './locations/residential/gas_station';
import { diner } from './locations/residential/diner';
import { church } from './locations/residential/church';

import { downtown } from './locations/downtown/downtown';
import { mall } from './locations/downtown/mall';
import { apartments } from './locations/downtown/apartments';

import { industrial_district } from './locations/industrial/industrial_district';
import { cemetery } from './locations/industrial/cemetery';

// --------------------------------------------------
// LOCATION CREATION
// --------------------------------------------------

export function createLocation(
  id,
  name,
  subLocations,
  flags,
  interactText,
  displayText,
  goActions
) {
  return {
    type: 'location',
    id: id,
    name: name,
    subLocations: subLocations,
    flags: flags,
    interactText: interactText,
    displayText: displayText,
    interactions: {
      go: createInteraction('Go', goActions),
    },
  };
}

// --------------------------------------------------
// MESSAGE UI
// --------------------------------------------------

export function handleMsgUI() {
  window.setGame((prev) => ({
    ...prev,
    messageIndex: 0,
    choiceUIActive: false,
    interactionUIActive: true,
    toolsUIActive: true,
    messageActive: false,
  }));
}

// --------------------------------------------------
// LOCATION INITIALIZATION
// --------------------------------------------------

export async function locationDataInit() {
  return {
    municipal_district: municipal_district,
    outskirts: outskirts,
    town_hall: town_hall,
    mayors_office: mayors_office,
    sheriffs_station: sheriffs_station,
    high_school: high_school,
    jail: jail,
    hospital: hospital,
    morgue: morgue,

    residential_district: residential_district,
    hotel: hotel,
    diner: diner,
    gas_station: gas_station,
    church: church,
    player_room: player_room,
    suburban_neighborhood: suburban_neighborhood,
    gwens_house: gwens_house,

    downtown: downtown,
    mall: mall,
    apartments: apartments,

    industrial_district: industrial_district,
    cemetery: cemetery,

    // --------------------------------------------------
    // PIER
    // --------------------------------------------------

    pier: createLocation(
      'pier',
      'Pier',
      ['beach', 'lighthouse', 'downtown'],
      {},
      'You see the Pier.',
      'You are on the Pier.',
      [
        createAction(
          [
            {
              text: 'You walk to the Pier.',
            },
          ],
          () => {
            handleMsgUI();
            setPlayerLocation('pier');
            passTime(180);
          },
          () => true
        ),
      ]
    ),

    // --------------------------------------------------
    // BEACH
    // --------------------------------------------------

    beach: createLocation(
      'beach',
      'Beach',
      ['pier'],
      {},
      'You see the Beach.',
      'You are on the Beach.',
      [
        createAction(
          [
            {
              text: 'You walk down to the Beach.',
            },
          ],
          () => {
            handleMsgUI();
            setPlayerLocation('beach');
            passTime(180);
          },
          () => true
        ),
      ]
    ),

    // --------------------------------------------------
    // LIGHTHOUSE
    // --------------------------------------------------

    lighthouse: createLocation(
      'lighthouse',
      'Lighthouse',
      ['pier'],
      {},
      'You see the Lighthouse.',
      'You are in the Lighthouse.',
      [
        createAction(
          [
            {
              text: 'You enter the Lighthouse.',
            },
          ],
          () => {
            handleMsgUI();
            setPlayerLocation('lighthouse');
            passTime(180);
          },
          () => true
        ),
      ]
    ),

    // --------------------------------------------------
    // TRAILER PARK
    // --------------------------------------------------

    trailer_park: createLocation(
      'trailer_park',
      'Trailer Park',
      ['industrial_district'],
      {},
      'You see the Trailer Park.',
      'You are in the Trailer Park.',
      [
        createAction(
          [
            {
              text: 'You enter the Trailer Park.',
            },
          ],
          () => {
            handleMsgUI();
            setPlayerLocation('trailer_park');
            setBackgroundImg('trailer_park');
            passTime(180);
          },
          () => true
        ),
      ]
    ),

    // --------------------------------------------------
    // ABANDONED FACTORY
    // --------------------------------------------------

    factory: createLocation(
      'factory',
      'Abandoned Factory',
      ['industrial_district'],
      {},
      'You see an Abandoned Factory.',
      'You are in the Abandoned Factory.',
      [
        createAction(
          [
            {
              text: 'You enter the Abandoned Factory.',
            },
          ],
          () => {
            handleMsgUI();
            setPlayerLocation('factory');
            setBackgroundImg('factory');
            passTime(180);
          },
          () => true
        ),
      ]
    ),

    // --------------------------------------------------
    // SAW MILL
    // --------------------------------------------------

    mill: createLocation(
      'mill',
      'Saw Mill',
      ['industrial_district'],
      {},
      'You see the Mill.',
      'You are in the Mill.',
      [
        createAction(
          [
            {
              text: 'You enter the Mill.',
            },
          ],
          () => {
            handleMsgUI();
            setPlayerLocation('mill');
            passTime(180);
          },
          () => true
        ),
      ]
    ),
  };
}
