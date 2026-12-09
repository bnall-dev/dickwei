import {
  setMessage,
  setMessageActive,
  setDossierUIActive,
  setChoiceUIActive,
} from '../functions/game';

// --------------------------------------------------
// DOCUMENT CREATION
// --------------------------------------------------

export function createDocument(name, active) {
  return {
    name: name,
    active: active,
    editions: [],
  };
}

// --------------------------------------------------
// DOCUMENT INITIALIZATION
// --------------------------------------------------

export async function documentsDataInit() {
  return {
    // --------------------------------------------------
    // MISSION BRIEF
    // --------------------------------------------------

    mission_brief: {
      name: 'Mission Brief',
      active: true,
      unread: true,

      func: (setDossMods) => {
        setMessage([
          {
            text: 'Case #D5007004 \nAssigned Operative: [SO] D. Wei\n\nOn March 1, 20XX, at 4:30AM, a resident of the remote town of GoodWood was found dead. Initial reports from local authorities indicate murder. Details suggest possible connection to [REDACTED], necessitating immediate intervention.\n\nMission Objective: Operator is to assist local authorities in investigating the murder and apprehending the culprit. Assess validity of [REDACTED] involvement and proceed accordingly.',

            func: () => {
              setDossierUIActive(true);
              setChoiceUIActive(false);
              setMessage([{ text: 'You review your case files.' }]);
            },
          },
        ]);

        setMessageActive(true);
        setDossierUIActive(false);
      },
    },

    // --------------------------------------------------
    // AGENCY HANDBOOK
    // --------------------------------------------------

    handbook: {
      name: 'Agency Handbook',
      active: true,
      unread: false,
      unreadChapters: [0, 1, 2, 3, 4],

      chapters: [
        [
          {
            text: 'Introduction',

            func: () => {
              setChoiceUIActive(false);
              setDossierUIActive(true);

              window.setGame((prev) => ({
                ...prev,
                dossModules: 'handbook',
              }));

              window.getGame().documents.handbook.func();
            },
          },
        ],

        [
          {
            text: "The 5 AgenC's\n\nAgency Operatives have many characteristicss that set them apart, but there are 5 qualities that they truly exemplify. An Operative is:\n\n- COURAGEOUS\n- CLEVER\n- CLASSY\n- CHARMING\n- COOL\n\nImproving these qualities can yield many opportunities for success in the field.",

            func: () => {
              setChoiceUIActive(false);
              setDossierUIActive(true);

              window.setGame((prev) => ({
                ...prev,
                dossModules: 'handbook',
              }));

              window.getGame().documents.handbook.func();
            },
          },
        ],

        [
          {
            text: 'Mastering the Craft\n\nAgency Operatives have been trained as an expert in acquistion and application of information in the field. There are many ways an Operative can interact with their environment to progress with their Mission Objectives.\n\nOperatives are equipped with an array of standard equipment (See Ch. 3). In addition, many items may be acquired through interaction with people and objects and can be used in a variety of ways.',
          },

          {
            text: 'Operatives are highly skilled in observation and can examine people and objects to deduce their qualities. Additional information may be gleaned from repeated examinations.\n\nIn addition, Operatives are adept communicators and can obtain the means to their goals by talking to people in different ways.\nInvestigating is the direct method of inquiring about case-related matters. Chatting is the indirect method, talking to individuals about their personal lives.',

            func: () => {
              setChoiceUIActive(false);
              setDossierUIActive(true);

              window.setGame((prev) => ({
                ...prev,
                dossModules: 'handbook',
              }));

              window.getGame().documents.handbook.func();
            },
          },
        ],

        [
          {
            text: "Tools of the Trade\n\nOperatives are issued a standard set of tools to aid in case work.\n\nBadge - The Operative's primary means of identification. Operative class grants Top Secret security clearance and supercedence over local jurisdictions.\n\nDossier - A specially designed organizational tool for tracking mission objectives and organizing case-related documents.",
          },

          {
            text: "Smart Phone - A cellular communications device. Sattelite connection provides high speed internet access globally. Several proprietary applications are installed to assist in case work. Operatives are encouraged not to install applications for personal use.\n\nSidearm - The Operative's last resort in defense of self or civilian life. Typically a standard issue 9mm handgun, Operatives of [Special] deaignation are permitted personal choice of model.",

            func: () => {
              setChoiceUIActive(false);
              setDossierUIActive(true);

              window.setGame((prev) => ({
                ...prev,
                dossModules: 'handbook',
              }));

              window.getGame().documents.handbook.func();
            },
          },
        ],

        [
          {
            text: 'Professionalism in the Line of Duty\n\nOperatives are expected to represent The Agency to the highest standard.\n\n- Use of drugs, alcohol, and tobacco products is strictly forbidden while on duty.\n- Fraternization or personal relationships with individuals relevant to case work is strictly forbidden.\n\n* While Operatives of [Special] designation are permitted additional liberties in the field, it is highly encouraged to follow these rules as guidelines.',

            func: () => {
              setChoiceUIActive(false);
              setDossierUIActive(true);

              window.setGame((prev) => ({
                ...prev,
                dossModules: 'handbook',
              }));

              window.getGame().documents.handbook.func();
            },
          },
        ],
      ],

      func: () => {
        window.setGame((prev) => ({
          ...prev,
          dossModule: 'handbook',

          message: [
            {
              text: "The Agency Handbook\nOperative Field Guide & Reference\n\nTable of Contents\n\nCh. 1: Introduction\nCh. 2: The 5 AgenC's\nCh. 3: Mastering the Craft\nCh. 4: Tools of the Trade\nCh. 5: Professionalism in the Line of Duty",
            },
          ],
        }));
      },
    },

    // --------------------------------------------------
    // PERSONS OF INTEREST
    // --------------------------------------------------

    persons_of_interest: {
      name: 'Persons of Interest',
      active: true,
      unread: false,
      readNpcs: [],

      npcs: {
        sheriff: [
          {
            text: 'Name: Hayter, Dave\nAge: 66\nOccupation: Sheriff',

            func: () => {
              setChoiceUIActive(false);
              setDossierUIActive(true);

              window.setGame((prev) => ({
                ...prev,
                dossModules: 'persons_of_interest',
              }));

              window.getGame().documents.persons_of_interest.func();
            },
          },
        ],

        drew: [
          {
            text: 'Name: Bernard, Drew\nAge: 34\nOccupation: Deputy',

            func: () => {
              setChoiceUIActive(false);
              setDossierUIActive(true);

              window.setGame((prev) => ({
                ...prev,
                dossModules: 'persons_of_interest',
              }));

              window.getGame().documents.persons_of_interest.func();
            },
          },
        ],

        doctor: [
          {
            text: 'Name: Trey, Devon\nAge: 40\nOccupation: Doctor',

            func: () => {
              setChoiceUIActive(false);
              setDossierUIActive(true);

              window.setGame((prev) => ({
                ...prev,
                dossModules: 'persons_of_interest',
              }));

              window.getGame().documents.persons_of_interest.func();
            },
          },
        ],

        concierge: [
          {
            text: 'Name: Hallorann, Daniel\nAge: 76\nOccupation: Concierge',

            func: () => {
              setChoiceUIActive(false);
              setDossierUIActive(true);

              window.setGame((prev) => ({
                ...prev,
                dossModules: 'persons_of_interest',
              }));

              window.getGame().documents.persons_of_interest.func();
            },
          },
        ],
      },

      func: () => {
        window.setGame((prev) => ({
          ...prev,
          dossModule: 'persons_of_interest',

          message: [
            {
              text: 'This file contains information on individuals you meet during your investigation.',
            },
          ],
        }));
      },
    },

    // --------------------------------------------------
    // NEWSPAPER
    // --------------------------------------------------

    newspaper: {
      name: 'Good Times Daily',
      active: false,
      editions: [],
      unread: false,
      unreadEditions: [],

      editionsData: [
        {
          article: [
            {
              text: 'Miss GoodWood Pageant Announced!\n\nOn Saturday, Mayor Hawthorne made an announcement that the annual Miss GoodWood Pageant will be held at the end of the month. Applications can be obtained and submitted at the Town Hall.',

              func: () => {
                setChoiceUIActive(false);
                setDossierUIActive(true);

                window.setGame((prev) => ({
                  ...prev,
                  dossModule: 'newspaper',
                }));
              },
            },

            {
              text: 'Murder in Goodwood!\n\nTragedy struck on Sunday when GoodWood resident Grace Orlean ',

              func: () => {
                setChoiceUIActive(false);
                setDossierUIActive(true);

                window.setGame((prev) => ({
                  ...prev,
                  dossModule: 'newspaper',
                }));
              },
            },
          ],
        },
      ],

      func: () => {
        window.setGame((prev) => ({
          ...prev,
          dossModule: 'newspaper',

          message: [
            {
              text: 'The Good Times Daily Newspaper\n"How Things Are in Your Neck of the Woods"\n\n Community Funded',
            },
          ],
        }));
      },
    },

    // --------------------------------------------------
    // TOURISM BROCHURE
    // --------------------------------------------------

    brochure: {
      name: 'Tourism Brochure',
      active: false,
      unread: false,

      func: (setDossMods) => {
        setMessage([
          {
            text: 'Welcome to GoodWood!\nTourism Guide\n\n',

            func: () => {
              setDossierUIActive(true);
              setChoiceUIActive(false);
              setMessage([{ text: 'You review your case files.' }]);
            },
          },
        ]);

        setMessageActive(true);
        setDossierUIActive(false);
      },
    },
  };
}
