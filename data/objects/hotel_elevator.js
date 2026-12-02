import { createObject } from "../objects"
import { createInteraction, createAction, handleMsgUI, passTime } from "../../functions/game"

export const hotel_elevator = createObject(
      "hotel_elevator",
      "Elevator",
      "hotel",
      {},
      "The doors are closed.",
      [
            createAction(
              [
                {
                  text: "There is an electronic scanner near the button that calls the carriage down."
                }
              ],
              ()=>true,
              ()=>{
                handleMsgUI("objects", "hotel_elevator", "examine", 0)
                passTime(30)
              },
             
            )
          ],
          [
             createAction(
              [
                {
                  text: "Pressing the button doesn't seem to do anything. It's probably restricted to guests."
                }
              ],
              ()=>!window.getGame().player.inventory.includes("player_room_key"),
              ()=>{
                handleMsgUI("objects", "hotel_elevator", "use", 0)
                passTime(30)
              },
             
            ),
            createAction(
              [
                {
                  text: "Pressing the button doesn't seem to do anything. It's probably restricted to guests."
                }
              ],
              ()=>true,
              ()=>{
                handleMsgUI("objects", "hotel_elevator", "use", 1)
                passTime(30)
              },
             
            )
          ]
      
    )