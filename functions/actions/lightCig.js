export function lightCig(setAshWidth, setLightCount) {
  var newText = ' You light up a cigarette.';
  if (window.getGame().player.cigs == 1) {
    newText +=
      " It's your last one! You'll have to take a break and get more if you run out.";
  }
  window.setGame((prev) => ({
    ...prev,
    player: {
      ...prev.player,
      cigs: prev.player.cigs - 1,
      currentCig: 1440 + prev.player.currentCig,
    },

    displayText: prev.displayText + newText,
  }));
  setAshWidth(0);
  setLightCount((prev) => prev + 1);
}
