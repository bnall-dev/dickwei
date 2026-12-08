// --------------------------------------------------
// QUEST CREATION
// --------------------------------------------------

export function createQuest(id, name, active, complete, failed, subquests) {
  return {
    id: id,
    name: name,
    active: active,
    complete: complete,
    failed: failed,
    subquests: subquests,
  };
}

// --------------------------------------------------
// SUBQUEST CREATION
// --------------------------------------------------

export function createSubquest(
  id,
  objective,
  description,
  active,
  complete,
  failed
) {
  return {
    id: id,
    objective: objective,
    description: description,
    active: active,
    complete: complete,
    failed: failed,
  };
}

// --------------------------------------------------
// QUEST INITIALIZATION
// --------------------------------------------------

export async function questDataInit() {
  return {
    // --------------------------------------------------
    // REPORT FOR DUTY
    // --------------------------------------------------

    report_for_duty: createQuest(
      'report_for_duty',
      'Answering the Call',
      true,
      false,
      false,
      {
        report_to_sheriff: createSubquest(
          'report_to_sheriff',
          'Report to the Sheriff.',
          '"First order of business is to get acquainted with the local authorities."',
          true,
          false,
          false
        ),

        convince_drew: createSubquest(
          'convince_drew',
          "Convince the deputy that you're you.",
          '"That guy sure had a stick up his... Well, it\'s pretty bad that I lost my badge... I\'ll have to retrace my steps."',
          false,
          false,
          false
        ),
      }
    ),

    // --------------------------------------------------
    // AUTOPSY
    // --------------------------------------------------

    autopsy: createQuest('autopsy', 'Body of Evidence', false, false, false, {
      go_to_hospital: createSubquest(
        'go_to_hospital',
        'Report to the Hospital.',
        '"Time to get this case underway. The Sheriff and Deputy Drew are waiting for me to join them in observing the autopsy."',
        true,
        false,
        false
      ),
    }),

    // --------------------------------------------------
    // TOWN HALL MEETING
    // --------------------------------------------------

    town_hall_meeting: createQuest(
      'town_hall_meeting',
      "GoodWood's New Resident",
      false,
      false,
      false,
      {
        go_to_town_hall: createSubquest(
          'go_to_town_hall',
          'Speak at the Town Hall Meeting',
          '"It will take some time for the word to spread. I\'ll have to kill some time until everyone arrives in the evening."',
          true,
          false,
          false
        ),

        hotel_checkin: createSubquest(
          'hotel_checkin',
          'Find a Place to Stay',
          '"Looks like we\'re in this for the long haul. The Sheriff said that we could find clean, reasonably priced accommodations at the Cascadian Grande."',
          true,
          false,
          false
        ),
      }
    ),

    // --------------------------------------------------
    // OLD WOUNDS
    // --------------------------------------------------

    old_wounds: createQuest('old_wounds', 'Old Wounds', false, false, false, {
      investigate_ring: createSubquest(
        'investigate_ring',
        "Investigate Grace's Ring",
        '"Everything about this case matches the pattern except for this ring... I need to figure out what makes it unique."',
        true,
        false,
        false
      ),
    }),
  };
}
