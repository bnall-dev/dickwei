import {
  setInventoryUIActive,
  setInteractionUIActive,
  setToolsUIActive,
  setMessage,
  passTime,
} from '../game';

export function openInventory() {
  setInventoryUIActive(true);
  setInteractionUIActive(false);
  setToolsUIActive(false);
  setMessage([{ text: 'You take a look through your belongings.' }]);
  passTime(30);
}
