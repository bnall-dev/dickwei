export function setMusic(song) {
  window.setGame((prev) => ({ ...prev, music: song }));
}
