export function completeSubquest(quest, subquest) {
  window.setGame((prev) => ({
    ...prev,
    quests: {
      ...prev.quests,
      [quest]: {
        ...prev.quests[quest],
        unread: true,
        subquests: {
          ...prev.quests[quest].subquests,
          [subquest]: {
            ...prev.quests[quest].subquests[subquest],
            active: false,
            complete: true,
            unread: true,
          },
        },
      },
    },
  }));
}
