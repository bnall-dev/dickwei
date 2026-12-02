import { createLocation, handleMsgUI } from "../../locations"
import { createInteraction, createAction, passTime, setBackgroundImg, setPlayerLocation, setMessageActive, setInteractionUIActive, setToolsUIActive , createMessage} from "../../../functions/game"


export const morgue = createLocation(
  "morgue",
  "Morgue",
  [
    "hospital"
  ], {},
 {hospital: "You see a sign indicating the direction of the morgue."},
  "You are in the morgue.",
  [
  createAction(
    [
      createMessage(
        "The door is locked. You see an electronic card reader near the knob. Looks like only someone with a key card can enter."
      )
    ],
    () => !window.getGame().player.inventory.includes("hospital_keycard"),
    () => {
  
      setInteractionUIActive(false)
      setToolsUIActive(false)
      setMessageActive(true)
      
      
      
      passTime(30)
    },
    
  ),
  createAction(
    [
      createMessage(
        "The card reader beeps and you enter the door. A set of stairs leads into the morgue"
      )
    ],
    () => window.getGame().player.inventory.includes("hospital_keycard"),
    () => {
  
      handleMsgUI()
      setPlayerLocation("morgue")
      
      
      passTime(30)
    },
    
  )
]
  
  )