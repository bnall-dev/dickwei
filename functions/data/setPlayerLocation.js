export function setPlayerLocation(loc) {
  window.setGame(
    prev => (
    {
      ...prev,
      
      player: {
        ...prev.player,
        location: loc
      },
    })
  )
}
