import {
  setPhoneUIActive,
  setInteractionUIActive,
  setToolsUIActive,
  setChoiceUIActive,
  setMessage,
  passTime,
} from '../game';

export function openPhone() {
  setPhoneUIActive(true);
  setInteractionUIActive(false);
  setToolsUIActive(false);
  setChoiceUIActive(false);
  setMessage([{ text: 'You take a look at your phone.' }]);
  passTime(30);
}
