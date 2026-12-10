import { createInteraction } from '../functions/game';

// --------------------------------------------------
// NPC IMPORTS
// --------------------------------------------------

import { sheriff } from './npcs/sheriff';
import { drew } from './npcs/drew';

import { gwen } from './npcs/gwen';
import { sabra } from './npcs/sabra';
import { rikki } from './npcs/rikki';
import { breezy } from './npcs/breezy';
import { heather } from './npcs/heather';
import { monica } from './npcs/monica';
import { ghost } from './npcs/ghost';

import { mayor } from './npcs/mayor';
import { doctor } from './npcs/doctor';
import { nurse } from './npcs/nurse';
import { waitress } from './npcs/waitress';
import { cook } from './npcs/cook';
import { bartender } from './npcs/bartender';
import { mechanic } from './npcs/mechanic';
import { priest } from './npcs/priest';
import { principal } from './npcs/principal';
import { teacher } from './npcs/teacher';
import { coach } from './npcs/coach';
import { lawyer } from './npcs/lawyer';
import { mailman } from './npcs/mailman';
import { homeless } from './npcs/homeless';
import { concierge } from './npcs/concierge';
import { wrestler } from './npcs/wrestler';
import { welder } from './npcs/welder';
import { otaku } from './npcs/otaku';
import { fortuneTeller } from './npcs/fortuneTeller';
import { journalist } from './npcs/journalist';
import { bouncer } from './npcs/bouncer';

import { old_woman } from './npcs/old_woman';

// --------------------------------------------------
// NPC CREATION
// --------------------------------------------------

export function createNpc(
  id,
  name,
  preName,
  location,
  specialLocation,
  flags,
  interactText,
  interactions,
  schedule
) {
  return {
    id: id,
    type: 'npc',
    name: name,
    preName: preName,
    location: location,
    specialLocation: specialLocation,
    flags: flags,
    interactText: interactText,
    interactions: interactions,
    schedule: schedule,
  };
}

// --------------------------------------------------
// NPC INITIALIZATION
// --------------------------------------------------

export async function npcDataInit() {
  return {
    gwen,
    sabra,
    rikki,
    breezy,
    heather,
    monica,
    ghost,

    sheriff,
    drew,
    mayor,
    doctor,
    concierge,
    waitress,
    cook,
    bartender,
    mechanic,
    priest,
    principal,
    teacher,
    coach,
    lawyer,
    mailman,
    fortuneTeller,
    homeless,
    wrestler,
    welder,
    otaku,
    journalist,
    bouncer,

    nurse,
    old_woman: old_woman,
  };
}

/*

import { createNpc } from '../npcs';
import {
  createInteraction,
  createAction,
  passTime,
  setSpeaker,
  createMessage,
} from '../../functions/game';

export const  = createNpc(
  '',
  '',
  '',
  '',
  '',
  { have_met: false },
  '',
  {
    examine: createInteraction('Examine', [
      createAction(
        [createMessage('')],
        () => true,
        () => {}
      ),
    ]),
    investigate: createInteraction('Investigate', [
      createAction(
        [createMessage('')],
        () => true,
        () => {}
      ),
    ]),
    chat: createInteraction('Chat', [
      createAction(
        [createMessage('')],
        () => true,
        () => {}
      ),
    ]),
  },
  {
    sunday: {
      am: '',
      pm: '',
    },
    monday: {
      am: '',
      pm: '',
    },
    tuesday: {
      am: '',
      pm: '',
    },
    wednesday: {
      am: '',
      pm: '',
    },
    thursday: {
      am: '',
      pm: '',
    },
    friday: {
      am: '',
      pm: '',
    },
    saturday: {
      am: '',
      pm: '',
    },
  }
);


*/
