import { createObject } from "../objects"
import { createInteraction, createAction, handleMsgUI, passTime, createMessage } from "../../functions/game"

export const post_box = createObject(
  "post_box",
  "Post Box",
  "municipal_district", {},
  "You could mail a letter or package here if you had one.",
  [
    createAction(
      [
        createMessage(
          "The red metal box has a one-way slot where you can deposit mail.",
          () => {
            
            passTime(30)
          },
        )
      ],
      
      () => true
    )
  ],
  [
    createAction(
      [
        createMessage(
          "You don't have anything you can send!",
          () => {
            
            passTime(30)
          },
        )
      ],
      
      () => true
    )
  ]
  
)