import React from 'react';

import {
  setMessageActive,
  setMessage,
  setDossierUIActive,
} from '../functions/game';

function DossierUI() {
  const game = window.getGame();

  // --------------------------------------------------
  // READ STATUS
  // --------------------------------------------------

  function markDocumentRead(id) {
    window.setGame((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [id]: {
          ...prev.documents[id],
          unread: false,
        },
      },
    }));
  }

  function markHandbookChapterRead(index) {
    window.setGame((prev) => {
      const handbook = prev.documents.handbook;
      const unreadChapters = (handbook.unreadChapters || []).filter(
        (chapter) => chapter !== index
      );

      return {
        ...prev,
        documents: {
          ...prev.documents,
          handbook: {
            ...handbook,
            unreadChapters,
            unread: unreadChapters.length > 0,
          },
        },
      };
    });
  }

  function markPersonRead(id) {
    window.setGame((prev) => {
      const persons = prev.documents.persons_of_interest;
      const readNpcs = persons.readNpcs || [];

      return {
        ...prev,
        documents: {
          ...prev.documents,
          persons_of_interest: {
            ...persons,
            readNpcs: readNpcs.includes(id) ? readNpcs : [...readNpcs, id],
          },
        },
      };
    });
  }

  function markNewspaperRead(day) {
    window.setGame((prev) => {
      const newspaper = prev.documents.newspaper;
      const unreadEditions = (newspaper.unreadEditions || []).filter(
        (edition) => edition !== day
      );

      return {
        ...prev,
        documents: {
          ...prev.documents,
          newspaper: {
            ...newspaper,
            unreadEditions,
            unread: unreadEditions.length > 0,
          },
        },
      };
    });
  }

  function markQuestRead(id) {
    window.setGame((prev) => {
      const quest = prev.quests[id];
      const subquests = {};

      Object.entries(quest.subquests).forEach(([key, subquest]) => {
        subquests[key] = {
          ...subquest,
          unread: false,
        };
      });

      return {
        ...prev,
        quests: {
          ...prev.quests,
          [id]: {
            ...quest,
            unread: false,
            subquests,
          },
        },
      };
    });
  }

  // --------------------------------------------------
  // UNREAD CHECKS
  // --------------------------------------------------

  function hasUnreadHandbook() {
    return (game.documents.handbook.unreadChapters || []).length > 0;
  }

  function hasUnreadPeople() {
    const persons = game.documents.persons_of_interest;
    const readNpcs = persons.readNpcs || [];

    return Object.values(game.npcs).some(
      (npc) => npc.flags.have_met && !readNpcs.includes(npc.id)
    );
  }

  function hasUnreadDocument(doc) {
    return (
      doc.unread === true ||
      (doc.unreadEditions || []).length > 0 ||
      (doc.unreadChapters || []).length > 0
    );
  }

  // --------------------------------------------------
  // QUESTS
  // --------------------------------------------------

  const questList = Object.values(game.quests)
    .filter((quest) => {
      return (
        quest.active ||
        quest.unread ||
        Object.values(quest.subquests).some((sq) => sq.unread)
      );
    })
    .map((quest) => {
      let description = `${quest.name}\n\n`;

      Object.values(quest.subquests)
        .filter((sq) => sq.active || sq.unread)
        .forEach((sq) => {
          description += `${sq.objective}\n${sq.description}\n\n`;
        });

      return (
        <li key={quest.id}>
          <button
            className={
              quest.unread ||
              Object.values(quest.subquests).some((sq) => sq.unread)
                ? 'dossier-alert'
                : ''
            }
            onClick={() => {
              markQuestRead(quest.id);
              setMessage([{ text: description }]);
            }}
          >
            {quest.name}
          </button>
        </li>
      );
    });

  // --------------------------------------------------
  // DOCUMENTS
  // --------------------------------------------------

  const documentsList = Object.entries(game.documents)
    .filter(([id, doc]) => doc.active === true)
    .map(([id, doc]) => {
      let unread = hasUnreadDocument(doc);

      if (id === 'handbook') {
        unread = unread || hasUnreadHandbook();
      }

      if (id === 'persons_of_interest') {
        unread = unread || hasUnreadPeople();
      }

      return (
        <li key={id}>
          <button
            className={unread ? 'dossier-alert' : ''}
            onClick={() => {
              if (
                id !== 'handbook' &&
                id !== 'persons_of_interest' &&
                id !== 'newspaper'
              ) {
                markDocumentRead(id);
              } else {
                markDocumentRead(id);
              }

              if (doc.func) doc.func();
            }}
          >
            {doc.name}
          </button>
        </li>
      );
    });

  // --------------------------------------------------
  // HANDBOOK
  // --------------------------------------------------

  function Handbook() {
    const handbook = game.documents.handbook;
    const unreadChapters = handbook.unreadChapters || [];

    const chapterList = handbook.chapters.map((chapter, index) => (
      <li key={index}>
        <button
          className={unreadChapters.includes(index) ? 'dossier-alert' : ''}
          onClick={() => {
            markHandbookChapterRead(index);
            setMessageActive(true);
            setDossierUIActive(false);
            setMessage(handbook.chapters[index]);
          }}
        >
          Chapter {index + 1}
        </button>
      </li>
    ));

    return (
      <div>
        <ul>{chapterList}</ul>

        <button
          onClick={() => {
            setMessage([{ text: 'You review your case files.' }]);
            window.setGame((prev) => ({ ...prev, dossModule: 'main' }));
          }}
        >
          Back
        </button>
      </div>
    );
  }

  // --------------------------------------------------
  // PERSONS OF INTEREST
  // --------------------------------------------------

  function Persons() {
    const persons = game.documents.persons_of_interest;
    const readNpcs = persons.readNpcs || [];

    const personList = Object.values(game.npcs).map((npc) => {
      const unread = npc.flags.have_met && !readNpcs.includes(npc.id);
      const personDocument = persons.npcs[npc.id];

      return (
        <li
          key={npc.id}
          style={{ display: npc.flags.have_met ? 'block' : 'none' }}
        >
          <button
            className={unread ? 'dossier-alert' : ''}
            onClick={() => {
              markPersonRead(npc.id);
              setMessageActive(true);
              setDossierUIActive(false);
              setMessage(personDocument);
            }}
          >
            {npc.name}
          </button>
        </li>
      );
    });

    return (
      <div>
        <ul>{personList}</ul>

        <button
          onClick={() => {
            setMessage([{ text: 'You review your case files.' }]);
            window.setGame((prev) => ({ ...prev, dossModule: 'main' }));
          }}
        >
          Back
        </button>
      </div>
    );
  }

  // --------------------------------------------------
  // NEWSPAPER
  // --------------------------------------------------

  function Newspaper() {
    const [page, setPage] = React.useState(1);
    const newspaper = game.documents.newspaper;

    const editionList = Array.from(
      { length: page === 1 ? 15 : 16 },
      (_, index) => {
        const day = page === 1 ? index + 1 : index + 16;
        const available = newspaper.editions.includes(day);
        const unread = (newspaper.unreadEditions || []).includes(day);

        return (
          <li key={day}>
            <button
              className={unread ? 'dossier-alert' : ''}
              style={{
                color: available ? 'white' : 'dimgrey',
                border: `1px solid ${available ? 'white' : 'dimgrey'}`,
              }}
              disabled={!available}
              onClick={() => {
                markNewspaperRead(day);
                setMessageActive(true);
                setDossierUIActive(false);
                setMessage(newspaper.editionsData[day - 1].article);
              }}
            >
              Day {day}
            </button>
          </li>
        );
      }
    );

    return (
      <div>
        <ul>{editionList}</ul>

        <button onClick={() => setPage(page === 1 ? 2 : 1)}>
          {page === 1 ? 'Next Page' : 'Previous Page'}
        </button>

        <button
          onClick={() => {
            setMessage([{ text: 'You review your case files.' }]);
            window.setGame((prev) => ({ ...prev, dossModule: 'main' }));
          }}
        >
          Back
        </button>
      </div>
    );
  }

  // --------------------------------------------------
  // CLOSE DOSSIER
  // --------------------------------------------------

  function handleCloseDossier() {
    window.setGame((prev) => ({
      ...prev,
      dossierUIActive: false,
      interactionUIActive: true,
      toolsUIActive: true,
      message: [{ text: prev.locations[prev.player.location].displayText }],
      backgroundImage: prev.player.location,
    }));
  }

  // --------------------------------------------------
  // DISPLAY
  // --------------------------------------------------

  return (
    <div className={`DossierWrapper ${game.dossierUIActive ? 'active' : ''}`}>
      <div className="DossierUI">
        {game.dossModule === 'main' && (
          <div>
            <div>
              <p>Mission Objectives</p>
              <ul>{questList}</ul>
            </div>

            <div>
              <p>Documents</p>
              <ul>{documentsList}</ul>
            </div>

            <button onClick={handleCloseDossier}>Close</button>
          </div>
        )}

        {game.dossModule === 'handbook' && <Handbook />}

        {game.dossModule === 'persons_of_interest' && <Persons />}

        {game.dossModule === 'newspaper' && <Newspaper />}
      </div>
    </div>
  );
}

export default DossierUI;
