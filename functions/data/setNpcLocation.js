export function setNpcLocation(npc, location) {
  window.setGame(prev => ({
    ...prev,
    npcs: {
      ...prev.npcs,
      [npc]: {
        ...prev.npcs[npc],
        location: location,
        specialLocation: location,
      },
    },
  }));
}
