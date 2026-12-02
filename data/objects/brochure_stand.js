import { createObject } from "../objects"
import { createInteraction, createAction, handleMsgUI, passTime } from "../../functions/game"

export const brochure_stand = createObject(
      "brochure_stand",
      "Brochure Stand",
      "hotel",
      {},
      "The stand holds a variety of paper pamphlets.",
      [
            createAction(
              [
                {
                  text: "Most of the brochures advertise local businesses and natural attractions... but one catches your eye."
                }
              ],
              ()=> !window.getGame().documents.brochure.active,
              ()=>{
                
                passTime(30)
              },
              
            ),
            createAction(
              [
                {text: "Most of the brochures advertise local businesses and natural attractions."}
              ],
            ()=> window.getGame().documents.brochure.active,
               () => {
   
   passTime(30)
 },
 
            )
          ],
          [
  createAction(
    [
      { text: "You take a brochure that says 'Tourist Guide'." },
      { text: "*Document Obtained*" }
    ],
    () => !window.getGame().documents.brochure.active,
    () => {
      
      window.setGame(prev => ({
        ...prev,
        documents: {
          ...prev.documents,
          brochure: {
            ...prev.documents.brochure,
            active: true
          }
        }
      }))
      passTime(30)
    },
    
  ),
  createAction(
    [
    {
      text: "None of these seem useful."
    }],
    () => window.getGame().documents.brochure.active,
    () => {
      
      passTime(30)
    },
    
  )
]
      
    )