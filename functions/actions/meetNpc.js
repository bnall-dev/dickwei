import { triggerFlag } from '../game';

export function meetNpc(npc) {
  triggerFlag('npcs', npc, 'have_met', true);
}
