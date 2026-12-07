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
  setChoiceUIActive(!window.getGame().sceneActive);
  setMessageActive(false);
  setInteractionUIActive(window.getGame().sceneActive);
  setToolsUIActive(window.getGame().sceneActive);
  resetMessageIndex();
  setMessageCurrentObj();
  setSceneActive(false);
}
