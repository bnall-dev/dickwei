import { createObject } from "../objects"
import { createInteraction, createAction, handleMsgUI, passTime, setSpeaker, setNpcImg, createMessage } from "../../functions/game"

export const town_sign = createObject(
  "town_sign",
  "Welcome Sign",
  "outskirts", {},
  "A decorative wooden sign stands by the road leading into town.",
  [
    createAction(
      [
        createMessage("You approach the sign in awe."),
        createMessage(
          "'Welcome to GoodWood\nPopulation: 5,000... Plus You!'",
          () => {
            setSpeaker("player")
            setNpcImg("player")
          }
  
        ),
        createMessage(
          "\"Charming. Unfortunately, today I only bring it back to an even 5,000...\"",
          () => {
            setSpeaker("")
            setNpcImg("")
            passTime(60)
          }
          
        )
      ],
      
      () => true
    )
  ],
  [
    createAction(
      [
        createMessage(
          "You can't do much more than admire the craftsmanship."
          
        )
      ],
      ()=>true,
      () => {
  
  passTime(60)
}
      
    )
  ]
  
)