export function playerGetItem(item) {
  window.setGame(prev => ({
    ...prev,
    player: {
      ...prev.player,
      inventory: [
        ...prev.player.inventory,
        item
      ]
    }
  }))
}