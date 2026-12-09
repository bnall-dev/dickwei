export function addQuest(quest) {
  window.setGame((prev) => ({
    ...prev,
    quests: {
      ...prev.quests,
      [quest]: {
        ...prev.quests[quest],
        active: true,
        unread: true,
      },
    },
  }));
}
