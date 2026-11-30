

export function passTime(sec) {
  
  window.setGame(prev => ({
    ...prev,
    player: {
      ...prev.player,
      currentCig: prev.player.currentCig - sec
    }
  }))
  
  
  
}