export function completeQuest(quest) {
  window.setGame((prev) => ({
    ...prev,
    quests: {
      ...prev.quests,
      [quest]: {
        ...prev.quests[quest],
        complete: true,
        active: false,
        unread: true,
      },
    },
  }));
}
