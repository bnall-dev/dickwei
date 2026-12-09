import { setBackgroundImg } from './UI/setBackgroundImg';
import { setNpcImg } from './UI/setNpcImg';
import { changeDisplayText } from './UI/changeDisplayText';
import {
  setHeaderActive,
  setInventoryUIActive,
  setDossierUIActive,
  setPhoneUIActive,
  setToolsUIActive,
  setInteractionUIActive,
  setChoiceUIActive,
  setCancelUI,
} from './UI/setUIActive';
import { openInventory } from './UI/openInventory';
import { openDossier } from './UI/openDossier';
import { triggerFlag } from './data/triggerFlag';
import { setPlayerLocation } from './data/setPlayerLocation';
import { setNpcLocation } from './data/setNpcLocation';
import { setSceneActive } from './data/setSceneActive';
import { setMessage } from './data/setMessage';
import { setMessageActive } from './data/setMessageActive';
import { resetMessageIndex } from './data/resetMessageIndex';
import { addQuest } from './actions/addQuest';
import { completeQuest } from './actions/completeQuest';
import { completeSubquest } from './actions/completeSubquest';
import { endScene } from './actions/endScene';
import { loadGame } from './actions/loadGame';
import { endDay } from './actions/endDay';
import { startNewGame } from './actions/startNewGame';
import { buyNewspaper } from './actions/buyNewspaper';
import { passTime } from './actions/passTime';
import { meetNpc } from './actions/meetNpc';
import { lightCig } from './actions/lightCig';
import { playerGetItem } from './actions/playerGetItem';
import { setMessageCurrentObj } from './scene/setMessageCurrentObj';
import { examineBody } from './scene/examineBody';
import { townHallTakeQuestions } from './scene/townHallTakeQuestions';
import { setMusic } from './actions/setMusic';

export {
  setBackgroundImg,
  setNpcImg,
  changeDisplayText,
  setInventoryUIActive,
  setDossierUIActive,
  setPhoneUIActive,
  setToolsUIActive,
  setInteractionUIActive,
  setChoiceUIActive,
  setHeaderActive,
  openInventory,
  openDossier,
  setCancelUI,
  triggerFlag,
  setPlayerLocation,
  setNpcLocation,
  setSceneActive,
  setMessage,
  setMessageActive,
  resetMessageIndex,
  addQuest,
  completeQuest,
  completeSubquest,
  endScene,
  loadGame,
  endDay,
  passTime,
  startNewGame,
  meetNpc,
  lightCig,
  playerGetItem,
  buyNewspaper,
  examineBody,
  townHallTakeQuestions,
  setMessageCurrentObj,
  setMusic,
};

export function createInteraction(text, actions) {
  return {
    text: text,
    actions: actions,
  };
}

export function startAction(msg) {
  resetMessageIndex();
  setMessageActive(true);
  setChoiceUIActive(false);
  setMessage(msg);
}

export function createAction(msg, cond, func = () => {}) {
  return {
    message: msg,
    func: () => {
      startAction(msg);
      func();
    },
    condition: cond,
  };
}

export function createMessage(text, func = () => {}) {
  return {
    text: text,
    func: func,
  };
}

export function handleMsgUI(cat, obj, act, i) {
  window.setGame((prev) => ({
    ...prev,
    messageIndex: 0,
    messageActive: true,
    choiceUIActive: false,
    message: window.getGame()[cat][obj].interactions[act].actions[i].message,
  }));
}

export function handleInteraction(obj) {
  if (obj.name) {
    window.setGame((prev) => ({
      ...prev,
      displayText:
        obj.type != 'location'
          ? obj.interactText
          : obj.interactText[window.getGame().player.location],
      currentObj: obj,
      interaction: Object.values(obj.interactions),
      choiceUIActive: true,
      interactionUIActive: false,
      toolsUIActive: false,
      inventoryUIActive: false,
    }));
    if (obj.type !== 'location') {
      if (obj.type == 'npc') {
        setNpcImg(obj.id);
      } else setBackgroundImg(obj.id);
    }

    passTime(10);
  }
}

export function setSpeaker(spk) {
  window.setGame((prev) => ({
    ...prev,
    speaker: spk,
  }));
}

export function addSubquest(questId, subquest) {
  window.setGame((prev) => ({
    ...prev,
    quests: {
      ...prev.quests,
      [questId]: {
        ...prev.quests[questId],
        unread: true,
        subquests: {
          ...prev.quests[questId].subquests,
          [subquest.id]: {
            ...subquest,
            active: true,
            unread: true,
          },
        },
      },
    },
  }));
}

export function updateDocument(documentId, updates = {}) {
  window.setGame((prev) => ({
    ...prev,
    documents: {
      ...prev.documents,
      [documentId]: {
        ...prev.documents[documentId],
        ...updates,
        unread: true,
      },
    },
  }));
}

export function updateHandbookChapter(index) {
  window.setGame((prev) => {
    const handbook = prev.documents.handbook;
    const unreadChapters = handbook.unreadChapters || [];

    return {
      ...prev,
      documents: {
        ...prev.documents,
        handbook: {
          ...handbook,
          unreadChapters: unreadChapters.includes(index)
            ? unreadChapters
            : [...unreadChapters, index],
        },
      },
    };
  });
}

export function updatePersonOfInterest(npcId) {
  window.setGame((prev) => {
    const persons = prev.documents.persons_of_interest;

    return {
      ...prev,
      documents: {
        ...prev.documents,
        persons_of_interest: {
          ...persons,
          readNpcs: (persons.readNpcs || []).filter((id) => id !== npcId),
        },
      },
    };
  });
}
