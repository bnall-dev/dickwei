import { createNpc } from "../npcs"
import { createInteraction, createAction, handleMsgUI, passTime, setSpeaker } from "../../functions/game"


export const concierge = createNpc(
      "concierge",
      "Danny",
      "Concierge",
      "elsewhere",
      "elsewhere",
      {have_met: false},
      "You see Danny.",
      {
        examine: createInteraction(
          "Examine",
          [
            createAction(
              [
                {
                  text: "He is a very old man wearing thick spectacles. He has a tired, vacant gaze and a serene smile."
                }
              ],
              ()=>true,
              ()=>{
                passTime(30)
              },
              
            )
          ]
        ),
         investigate: createInteraction(
          "Investigate",
          [
            createAction(
              [
                {
                  text: ""
                }
              ],
              ()=>true,
              ()=>{
                handleMsgUI(window.getGame().npcs.concierge.interactions.investigate.actions[0].message)
              },
             
            )
          ]
        ),
         chat: createInteraction(
          "Chat",
          [
            createAction(
              [
                {
                  text: "\"Oh, me? I've taken care here at the Cascadian for a long time... Since before it became a 'resort.'\""
                }
              ],
              ()=>true,
              ()=>{
                passTime(30)
              },
              
            )
          ]
        )
        
      },
      {
  sunday: {
    am: "hotel",
    pm: "hotel"
  },
  monday: {
    am: "hotel",
    pm: "hotel"
  },
  tuesday: {
    am: "hotel",
    pm: "hotel"
  },
  wednesday: {
    am: "hotel",
    pm: "hotel"
  },
  thursday: {
    am: "hotel",
    pm: "hotel"
  },
  friday: {
    am: "hotel",
    pm: "hotel"
  },
  saturday: {
    am: "hotel",
    pm: "hotel"
  }}
    )