import {
  setDossierUIActive,
  setChoiceUIActive,
  setInteractionUIActive,
  setToolsUIActive,
  setMessage,
  passTime,
} from '../game';

export function openDossier() {
  setDossierUIActive(true);
  setInteractionUIActive(false);
  setToolsUIActive(false);
  setChoiceUIActive(false);
  setMessage([{ text: 'You review your case files.' }]);
  passTime(30);
}
