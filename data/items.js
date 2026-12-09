import {
  triggerFlag,
  createInteraction,
  createAction,
  handleMsgUI,
  passTime,
  openDossier,
  openPhone,
  createMessage,
} from '../functions/game';

import { player_badge } from './items/player_badge';
import { dossier } from './items/dossier';
import { player_gun } from './items/player_gun';
import { bone_ring } from './items/bone_ring';
import { purity_ring } from './items/purity_ring';
import { cigarettes_open } from './items/cigarettes_open';
import { player_phone } from './items/player_phone';
import { hospital_keycard } from './items/hospital_keycard';
import { hotel_keycard } from './items/hotel_keycard';

export function createItem(id, name, flags, interactText, interactions) {
  return {
    type: 'item',
    id,
    name,
    flags,
    interactText,
    interactions,
  };
}

export async function itemDataInit() {
  return {
    player_badge,
    dossier,
    player_gun,
    bone_ring,
    purity_ring,
    cigarettes_open,
    player_phone,
    hospital_keycard,
    hotel_keycard,
  };
}

/*

import {createItem} from '../items'

import {createInteraction, createAction,  createMessage, passTime} from '../../functions/game'

export const  = createItem(
      '',
      '',
      {},
      '',
      {
        examine: createInteraction('Examine', [
          createAction(
            [
                createMessage(
                ''
                ),
            ],
            () => true,
            () => {
              passTime(30);
            }

          ),
        ]),

        use: createInteraction('Use', [
          createAction(
            [
              createMessage(
              ''
              )
            ],
              () => true,
            () => {
              passTime(60);
            },

          ),
        ]),
      }
    ),


*/
