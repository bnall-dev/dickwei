export function buyNewspaper() {
  window.setGame((prev) => {
    const day = prev.day;
    const newspaper = prev.documents.newspaper;
    const editions = newspaper.editions.includes(day)
      ? newspaper.editions
      : [...newspaper.editions, day];

    const unreadEditions = newspaper.unreadEditions || [];

    return {
      ...prev,
      player: {
        ...prev.player,
        cents: prev.player.cents - 50,
      },
      documents: {
        ...prev.documents,
        newspaper: {
          ...newspaper,
          active: true,
          unread: true,
          editions,
          unreadEditions: unreadEditions.includes(day)
            ? unreadEditions
            : [...unreadEditions, day],
        },
      },
    };
  });
}
