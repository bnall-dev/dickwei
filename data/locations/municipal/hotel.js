import { createLocation, handleMsgUI } from "../../locations"

import {
  createInteraction,
  createAction,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setMessageActive,
  setSpeaker,
  setToolsUIActive,
  setNpcImg,
  setInteractionUIActive,
  setMessage,
  setChoiceUIActive,
  createMessage 
} from "../../../functions/game"

export const hotel = createLocation(
  "hotel",
  "The Cascadian Grande",
  ["player_room", "municipal_district"], {},
  {
    municipal_district: "The hotel resort overlooks a waterfall where the river empties into the lake below. The front door leads into the lobby.",
    player_room: "The door to your room exits into the hall leading to the hotel lobby."
  },
  "You are in the lobby of the Cascadian Grande Hotel.",
  [
    createAction(
      [
      {
        text: "You enter the hotel lobby. No one seems to be present at the concierge desk.",
        func: () => {
          setNpcImg("player")
          setSpeaker("player")
          
          
        }
      },
      {
        text: "\"It's a nice place, but I doubt we'll need a room.\"",
        func: () => {
          setNpcImg("")
          setSpeaker("")
          setInteractionUIActive(true)
          setToolsUIActive(true)
          setMessageActive(false)
          setChoiceUIActive(false)
          setMessage([{
            text: window.getGame().locations[window.getGame().player.location].displayText
          }])
        }
        
      }],
      () => window.getGame().npcs.concierge.location != "hotel",
      () => {
        
        setInteractionUIActive(false)
        setToolsUIActive(false)
        setMessageActive(true)
        setPlayerLocation("hotel")
        setBackgroundImg("hotel")
        passTime(180)
      },
      
      
    ),
       createAction(
      [
        createMessage("As you enter the lobby, you are swiftly approached by an old man, the concierge."),
        createMessage(
          "\"Welcome to the Cascadian Grande!\""
        )
      ],
      () => window.getGame().quests.town_hall_meeting.subquests.hotel_checkin.active,
      () => {
        setNpcImg("concierge")
        setPlayerLocation("hotel")
        setBackgroundImg("hotel")
        passTime(180)
      },
      
      
    ),
    createAction(
      [
      {
        text: "You enter the Hotel."
      }],
      () => true,
      () => {
        handleMsgUI()
        setPlayerLocation("hotel")
        setBackgroundImg("hotel")
        passTime(180)
      },
      
      
    )
  ]
)