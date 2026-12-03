import { createObject } from "../objects"
import { createInteraction, createAction, handleMsgUI, passTime, setNpcImg, setChoiceUIActive, setSpeaker, setMessage, setMessageActive, createMessage } from "../../functions/game"

export const booth = createObject(
      "booth",
      "Booth",
      "diner",
      {},
      "There is a free booth if you want something to eat.",
      [
            createAction(
              [
                createMessage(
                  "The table and seats are immaculately clean and all the condiments have been freshly stocked."
                )
              ],
              ()=>true,
              ()=>{
                passTime(30)
              },
              
            )
          ],
          [
  createAction(
    [
      createMessage(
        "You take a seat.",
        ()=>{
          setNpcImg("waitress")
        setSpeaker("waitress")
        setMessageActive(true)
        setChoiceUIActive(false)
        }
      ),
      createMessage(
        "\"What can we get ya, hon'?\"",
        func: () => {
            
            setSpeaker("")
            
            setMessageActive(false)
            setChoiceUIActive(true)
            
          },
      ),
      createMessage(
        "You take a look at the menu.",

      )
   
    ],
    () => true,
    () => {
      passTime(30)
    },
    
  )
]
      
      
    )