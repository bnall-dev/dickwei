export function setSceneActive(bool) {
  window.setGame(prev => ({
    ...prev,
    sceneActive: bool,
  }));
}
