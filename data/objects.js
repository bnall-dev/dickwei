import { createInteraction } from '../functions/game';

import { player_car } from './objects/player_car';
import { town_sign } from './objects/town_sign';
import { fountain } from './objects/fountain';
import { post_box } from './objects/post_box';
import { newspaper_box } from './objects/newspaper_box';
import { jukebox } from './objects/jukebox';
import { booth } from './objects/booth';
import { brochure_stand } from './objects/brochure_stand';
import { hotel_elevator } from './objects/hotel_elevator';

// --------------------------------------------------
// OBJECT CREATION
// --------------------------------------------------

export function createObject(
  id,
  name,
  location,
  flags,
  interactText,
  examineActions,
  useActions
) {
  return {
    type: 'object',
    id: id,
    name: name,
    location: location,
    flags: flags,
    interactText: interactText,
    interactions: {
      examine: createInteraction('Examine', examineActions),
      use: createInteraction('Use', useActions),
    },
  };
}

// --------------------------------------------------
// OBJECT INITIALIZATION
// --------------------------------------------------

export async function objectDataInit() {
  return {
    player_car: player_car,
    town_sign: town_sign,
    newspaper_box: newspaper_box,
    post_box: post_box,
    fountain: fountain,
    jukebox: jukebox,
    booth: booth,
    brochure_stand: brochure_stand,
    hotel_elevator: hotel_elevator,
  };
}
