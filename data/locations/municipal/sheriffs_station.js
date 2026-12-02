import { createLocation, handleMsgUI } from "../../locations"
import { meetNpc, triggerFlag, createInteraction, createAction, passTime, setBackgroundImg, setPlayerLocation, setInteractionUIActive, setToolsUIActive, setMessageActive, setNpcImg, setSpeaker,  createMessage} from "../../../functions/game"

import {scenes} from "../../scenes"

export const sheriffs_station = createLocation(
    "sheriffs_station",
    "Sheriff's Station",
    [
      "jail",
      "municipal_district"
    ], { player_needs_badge: false },
    {municipal_district: "You see the Sheriff's Station.",
      jail: "The secure door leads back into the Sheriff's Station."
    },
    "You stand in the Sheriff's Station. Several hunting and fishing trophies decorate the walls.",
    [
  createAction(
    scenes.sheriff_station_have_badge,
    () => window.getGame().locations.sheriffs_station.flags.player_needs_badge == true && window.getGame().player.inventory.includes("player_badge"),
    () => {
      
      
      setPlayerLocation("sheriffs_station")
      setBackgroundImg("sheriffs_station")
      setInteractionUIActive(false)
      setToolsUIActive(false)
      setMessageActive(true)
      passTime(180)
      
    },
    
  ),
  createAction(
    [
    {
      text: "You enter the Sheriff's Station."
    }],
    () => true,
    () => {
      
      handleMsgUI()
      setPlayerLocation("sheriffs_station")
      setBackgroundImg("sheriffs_station")
      passTime(180)
      
    },
    
  )
]
    
    )