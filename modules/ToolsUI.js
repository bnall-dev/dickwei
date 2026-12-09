import React from 'react';

import { openInventory, openDossier, openPhone } from '../functions/game';

function ToolsUI() {
  const game = window.getGame();

  const documents = game.documents;

  const unreadDocuments = Object.values(documents).some((doc) => {
    return (
      doc.unread === true ||
      (doc.unreadEditions || []).length > 0 ||
      (doc.unreadChapters || []).length > 0
    );
  });

  const handbookUnread = (documents.handbook.unreadChapters || []).length > 0;

  const readNpcs = documents.persons_of_interest.readNpcs || [];

  const peopleUnread = Object.values(game.npcs).some((npc) => {
    return npc.flags.have_met && !readNpcs.includes(npc.id);
  });

  const questsUnread = Object.values(game.quests).some((quest) => {
    return (
      quest.unread === true ||
      Object.values(quest.subquests).some((subquest) => subquest.unread)
    );
  });

  const dossierUnread =
    unreadDocuments || handbookUnread || peopleUnread || questsUnread;

  return (
    <div className={`ToolsWrapper ${game.toolsUIActive ? 'active' : ''}`}>
      <div className="ToolsUI">
        <button onClick={openInventory}>Inventory</button>

        <button
          className={dossierUnread ? 'dossier-alert' : ''}
          onClick={openDossier}
        >
          Dossier
        </button>

        <button onClick={openPhone}>Phone</button>
      </div>
    </div>
  );
}

export default ToolsUI;
