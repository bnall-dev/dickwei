import { createObject } from "../objects"
import { createInteraction, createAction, handleMsgUI, passTime } from "../../functions/game"

export const _newObject = createObject({
      id: "_newObject",
      name: "",
      location: "",
      flags: {},
      interactText: "",
      examineActions:
          [
            createAction(
              [
                {
                  text: ""
                }
              ],
              ()=>true,
              ()=>{
                handleMsgUI("objects", "_newObject", "examine", 0)
                passTime(0)
              },
             
            )
          ],
          useActions: [
          
     
            createAction(
              [
                {
                  text: ""
                }
              ],
              ()=>true,
              ()=>{
                handleMsgUI("objects", "_newObject", "use", 0)
                passTime(0)
              },
             
            )
          ]
        
      
    })