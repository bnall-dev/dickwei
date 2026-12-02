import { createLocation, handleMsgUI } from "../../locations"
import { createInteraction, createAction, passTime, setBackgroundImg, setPlayerLocation, setMessageActive, setInteractionUIActive, setToolsUIActive, setNpcImg, setSpeaker } from "../../../functions/game"

export const industrial_district = createLocation(
  "industrial_district",
  "Industrial District",
  ["trailer_park", "cemetery", "mill", "factory", "municipal_district",
    "downtown"
  ], { road_blocked: true },
  {
    municipal_district: "A sturdy bridge crosses the river into the Industrial District."
  },
  "You are in the Industrial District.",
  [
        createAction(
          [
          {
            text: "A flatbed truck carrying logs has stopped on the bridge. A couple of its cargo straps have broken and several logs rolled off, blocking the bridge. Several men are helping the driver.",
            func:()=>{
              setNpcImg("player")
              setSpeaker("player")
            }
          },
            {
              text: "\"They seem to have the situation handled. I'm sure they'll have the way cleared soon enough.\"",
              func: ()=>{
                setNpcImg("")
                setSpeaker("")
              }
            }
          ],
          () => window.getGame().locations.industrial_district.flags.road_blocked,
          () => {
     
            passTime(60)
            setMessageActive(true)
            setInteractionUIActive(false)
            setToolsUIActive(false)
            
          },
         
          
        ),
        createAction(
          [
          {
            text: "You enter the Industrial District."
          }],
          () => true,
          () => {
            handleMsgUI()
            setPlayerLocation("industrial_district")
            setBackgroundImg("industrial_district")
            passTime(300)
          },
         
        )
      ]
)