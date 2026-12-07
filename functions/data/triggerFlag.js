export function triggerFlag(cat, item, flag, bool) {
  window.setGame(prev => ({
    ...prev,
    [cat]: {
      ...prev[cat],
      [item]: {
        ...prev[cat][item],
        flags: {
          ...prev[cat][item].flags,
          [flag]: bool,
        },
      },
    },
  }));
}
