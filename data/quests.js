// --------------------------------------------------
// QUEST CREATION
// --------------------------------------------------

export function createQuest(
  id,
  name,
  active,
  complete,
  failed,
  unread,
  subquests
) {
  return {
    id: id,
    name: name,
    active: active,
    complete: complete,
    failed: failed,
    subquests: subquests,
    unread: unread,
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
  failed,
  unread
) {
  return {
    id: id,
    objective: objective,
    description: description,
    active: active,
    complete: complete,
    failed: failed,
    unread: unread,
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
      true,
      {
        report_to_sheriff: createSubquest(
          'report_to_sheriff',
          'Report to the Sheriff.',
          '"First order of business is to get acquainted with the local authorities."',
          true,
          false,
          false,
          true
        ),

        convince_drew: createSubquest(
          'convince_drew',
          "Convince the deputy that you're you.",
          '"That guy sure had a stick up his... Well, it\'s pretty bad that I lost my badge... I\'ll have to retrace my steps."',
          false,
          false,
          false,
          false
        ),
      }
    ),

    // --------------------------------------------------
    // AUTOPSY
    // --------------------------------------------------

    autopsy: createQuest(
      'autopsy',
      'Body of Evidence',
      false,
      false,
      false,
      false,
      {
        go_to_hospital: createSubquest(
          'go_to_hospital',
          'Report to the Hospital.',
          '"Time to get this case underway. The Sheriff and Deputy Drew are waiting for me to join them in observing the autopsy."',
          true,
          false,
          false,
          false
        ),
      }
    ),

    // --------------------------------------------------
    // TOWN HALL MEETING
    // --------------------------------------------------

    townHall_meeting: createQuest(
      'townHall_meeting',
      "GoodWood's New Resident",
      false,
      false,
      false,
      false,
      {
        go_to_townHall: createSubquest(
          'go_to_townHall',
          'Speak at the Town Hall Meeting',
          '"It will take some time for the word to spread. I\'ll have to kill some time until everyone arrives in the evening."',
          true,
          false,
          false,
          false
        ),

        hotel_checkin: createSubquest(
          'hotel_checkin',
          'Find a Place to Stay',
          '"Looks like we\'re in this for the long haul. The Sheriff said that we could find clean, reasonably priced accommodations at the Cascadian Grande."',
          true,
          false,
          false,
          false
        ),
      }
    ),

    // --------------------------------------------------
    // OLD WOUNDS
    // --------------------------------------------------

    old_wounds: createQuest(
      'old_wounds',
      'Old Wounds',
      false,
      false,
      false,
      false,
      {
        investigate_ring: createSubquest(
          'investigate_ring',
          "Investigate Grace's Ring",
          '"Everything about this case matches the pattern except for this ring... I need to figure out what makes it unique."',
          true,
          false,
          false,
          false
        ),
      }
    ),
  };
}
