import {triggerFlag} from "../functions/game"

export function questDataInit(){
  
  function createQuest(name, active, complete, failed, subquests) {
    return{
      name: name,
      active: active,
      complete: complete,
      failed: failed,
      subquests: subquests
    }
  }
  
  function createSubquest(objective, description, active, complete, failed) {
    return {
      objective: objective,
      description: description,
      active: active,
      complete: complete,
      failed: failed
    }
  }
  
  
  return (
    {
      report_for_duty: createQuest(
        "Answering the Call",
        true,
        false,
        false,
        {
          report_to_sheriff: createSubquest(
            "Report to the Sheriff.",
            
            "\"First order of business is to get acquainted with the local authorities.\"",
            true,
            false,
            false
        ),
          convince_drew: createSubquest(
            "Convince the deputy that you're you.",
            "\"That guy sure had a stick up his... Well, it's pretty bad that I lost my badge... I'll have to retrace my steps.\"",
            false,
            false,
            false
          )
        }
      ),
      autopsy : createQuest(
        "Body of Evidence",
        false,
        false,
        false,
        
        {
          go_to_hospital: createSubquest(
            "Report to the Hospital.",
            "\"Time to get this case underway. The Sheriff and Deputy Drew are waiting for me to join them in observing the autopsy.\"",
            true,
            false,
            false
          )
        }
      ),
      
      
      town_hall_meeting: createQuest(
        "GoodWood's New Resident",
        false,
        false,
        false,
        {
          go_to_town_hall: createSubquest(
            "Speak at the Town Hall Meeting",
            "\"It will take some time for the word to spread. I'll have to kill some time until everyone arrives in the evening.\"",
            true,
            false,
            false
          ),
          hotel_checkin: createSubquest(
            "Find a Place to Stay",
            "\"Looks like we're in this for the long haul. The Sheriff said that we could find clean, reasonably priced accommodations at the Cascadian Grande.\"",
            true,
            false,
            false
          )
        }
      ),
           old_wounds : createQuest(
        "Old Wounds",
        false,
        false,
        false,
        
        {
          
          investigate_ring: createSubquest(
            "Investigate Grace's Ring",
            "\"Everything about this case matches the pattern except for this ring... I need to figure out what makes it unique.\"",
            true,
            false,
            false
          )
        }
      )
      
/*
      
  : createQuest(
   "",
   false,
   false,
   false,
   {
     : createSubquest(
       "",
       "",
       true,
       false,
       false
     )
     
   }
 )
      
*/
      
    }
  )
}