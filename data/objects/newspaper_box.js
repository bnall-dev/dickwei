import { createObject } from "../objects"
import { triggerFlag, createInteraction, createAction, handleMsgUI, passTime, setMessageActive, setChoiceUIActive, setMessage, setSpeaker, setNpcImg, createMessage , buyNewspaper} from "../../functions/game"

export const newspaper_box = createObject(
  "newspaper_box",
  "Newspaper Box",
  "municipal_district", {},
  "A coin operated metal box displays the front page of the Good Times Daily.",
  [
    createAction(
      [
        createMessage(
          "You examine today's headline:"
        ),
        createMessage(
          "'Miss Goodwood Pageant Announced!'",
          () => {
            setNpcImg("player")
            setSpeaker("player")
          }
        ),
        createMessage(
          "\"It looks like the press might not be aware of the case yet. I should probably meet the paper's editor at some point...\"",
          () => {
            setNpcImg("")
            setSpeaker("")
          }
        )
      ],
      () => window.getGame().day == 1,
      () => {
        passTime(60)
      }
    ),
  ],
  [
    createAction(
      [
        createMessage(
          "You already have a copy of today's paper."
        )
      ],
      () => window.getGame().documents.newspaper.editions.includes(window.getGame().day) == true,
      () => {
        passTime(60)
      }
    ),
    createAction(
      [
        createMessage(
          "A paper costs $0.50. If you had some change you could buy one."
        )
      ],
      () => window.getGame().player.cents == 0,
      () => { passTime(60) }
    ),
    createAction(
      [
        createMessage(
          "A paper costs $0.50. You don't have quite enough change to buy one."
        )
      ],
      () => window.getGame().player.cents < 50 && window.getGame().player.cents > 0,
      () => { passTime(60) }
    ),
    createAction(
      [
        createMessage(
          "A paper costs $0.50."
        )
      ],
      () => window.getGame().player.cents >= 50,
      () => {
        

        
        window.setGame(prev => ({
          ...prev,
          interaction:[ createInteraction(
            "Buy Newspaper",
            [
              createAction(
                [
                  createMessage(
                    "You insert a couple coins and open the door to receive today's paper.",
                    () => {
                     buyNewspaper()
                    }
                  ),
                  createMessage(
                    "*Document Obtained*",
                    () => {
                      window.setGame(prev => ({
                        ...prev,
                        interaction: [window.getGame().currentObj.interactions.examine, window.getGame().currentObj.interactions.use]
                      }))
                      
                      passTime(60)
                     
                    }
                  )
                ],
                () => true,

              )
              
            ]
          )]
        }))
                setMessageActive(false)
        setChoiceUIActive(true)
        
        
      }
    )
  ]
  
)