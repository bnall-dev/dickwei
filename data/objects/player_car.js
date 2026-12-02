import { createObject } from "../objects"
import { triggerFlag, createInteraction, createAction, handleMsgUI, passTime, playerGetItem, setSpeaker, setNpcImg, createMessage } from "../../functions/game"

export const player_car = createObject(
  "player_car",
  "Your Car",
  "outskirts",
  {
    first_examine: false
  },
  "Your field service vehicle.",
  [
    createAction(
      [
        createMessage(
          "It's a reliable and impressive piece of modern engineering."
        ),
        createMessage(
          "It is completely wrecked.",
          () => {
            passTime(60)
            triggerFlag("objects", "player_car", "first_examine", true)
          }
        )
        
        
      ],
      
      () => !window.getGame().objects.player_car.flags.first_examine
    ),
    createAction(
      [
        createMessage(
          "You give the car and the area around it a thorough search. Under the gas pedal, you discover... ",
          () => {
            setNpcImg("player")
            setSpeaker("player")
          }
        ),
        createMessage(
          "\"My badge!\""
        ),
        createMessage(
          "\"I certainly wouldn't get far without this...\"",
          () => {
            setSpeaker("")
            setNpcImg("")
          }
        ),
        createMessage(
          "*Obtained Badge*",
          () => {
            passTime(180)
            playerGetItem("player_badge")
          }
        )
        
      ],
      
      () => !window.getGame().player.inventory.includes("player_badge")
    ),
    createAction(
      [
        createMessage(
          "It's completely wrecked.",
          () => {
            passTime(60)
          },
        )
      ],
      
      () => true
    )
  ],
  [
    createAction(
      [
      createMessage("It is in absolutely no state to drive."),
      createMessage("You pat the crumpled hood empathetically.",
        ()=>{
          passTime(60)
        }
      )
],

      () => true
    )
  ]
  
)