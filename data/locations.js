import {
  setPlayerLocation,
  createAction,
  createInteraction,
  passTime,
  setMessageActive,
  setInteractionUIActive,
  setBackgroundImg,
  setToolsUIActive,
} from '../functions/game';

import { outskirts } from './locations/municipal/outskirts';
import { _municipalDistrict } from './locations/municipal/_municipalDistrict';
import { townHall } from './locations/municipal/townHall';
import { mayorsOffice } from './locations/municipal/mayorsOffice';
import { sheriffsStation } from './locations/municipal/sheriffsStation';
import { jail } from './locations/municipal/jail';
import { hospital } from './locations/municipal/hospital';
import { highSchool } from './locations/residential/highSchool';
import { morgue } from './locations/municipal/morgue';

import { _residentialDistrict } from './locations/residential/_residentialDistrict';
import { hotel } from './locations/municipal/hotel';
import { player_room } from './locations/residential/player_room';
import { suburban_neighborhood } from './locations/residential/suburban_neighborhood';
import { gwens_house } from './locations/residential/gwens_house';
import { gasStation } from './locations/residential/gasStation';
import { diner } from './locations/residential/diner';
import { church } from './locations/residential/church';
import { library } from './locations/residential/library';

import { downtown } from './locations/downtown/downtown';
import { mall } from './locations/downtown/mall';
import { apartments } from './locations/downtown/apartments';
import { newAgeStore } from './locations/downtown/newAgeStore';
import { arcade } from './locations/downtown/arcade';
import { officeBuilding } from './locations/downtown/officeBuilding';
import { lawOffice } from './locations/downtown/lawOffice';
import { cafe } from './locations/downtown/cafe';
import { bistro } from './locations/downtown/bistro';
import { danceClub } from './locations/downtown/danceClub';
import { theater } from './locations/downtown/theater';

import { _industrialDistrict } from './locations/industrial/_industrialDistrict';
import { cemetery } from './locations/industrial/cemetery';
import { sawMill } from './locations/industrial/sawMill';
import { factory } from './locations/industrial/factory';
import { trailerPark } from './locations/industrial/trailerPark';
import { saloon } from './locations/industrial/saloon';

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
    _municipalDistrict,
    outskirts,
    townHall,
    mayorsOffice,
    sheriffsStation,
    highSchool,
    jail,
    hospital,
    morgue,

    _residentialDistrict,
    hotel,
    diner,
    gasStation,
    church,
    player_room,
    suburban_neighborhood,
    gwens_house,
    library,

    downtown,
    mall,
    apartments,
    officeBuilding,
    lawOffice,
    cafe,
    theater,
    bistro,
    danceClub,
    arcade,
    newAgeStore,

    _industrialDistrict,
    trailerPark,
    saloon,
    sawMill,
    cemetery,
    factory,
  };
}

/*

import { createLocation, handleMsgUI } from '../../locations';
import {
  createInteraction,
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setMessageActive,
  setInteractionUIActive,
  setToolsUIActive,
} from '../../../functions/game';

export const  = createLocation(
  '',
  '',
  [],
  {},
  {},
  'You are in ',
  {
    go: createInteraction('Go', [
      createAction(
        [
          {
            text: 'You enter ',
          },
        ],
        () => true,
        () => {
          setPlayerLocation('');
          setBackgroundImg('');
          passTime(180);
        },

      ),
    ]),
  }
);


*/
