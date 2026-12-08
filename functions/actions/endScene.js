import {
  setChoiceUIActive,
  setMessageActive,
  setInteractionUIActive,
  setToolsUIActive,
  resetMessageIndex,
  setMessageCurrentObj,
  setSceneActive,
} from '../game';

export function endScene() {
  const sceneActive = window.getGame().sceneActive;

  setChoiceUIActive(!sceneActive);
  setMessageActive(false);
  setInteractionUIActive(sceneActive);
  setToolsUIActive(sceneActive);
  resetMessageIndex();
  setMessageCurrentObj();
  setSceneActive(false);
}
