import {setChoiceUIActive,  setMessageActive,  setBackgroundImg,  setMessage, setNpcImg,  setSpeaker, resetMessageIndex} from "../game"

import {scenes} from "../../data/scenes"

export function townHallQuestions(arr) {
  function continueExamination() {
  if (!["face", "body", "legs"].every(i => arr.includes(i))) {
    townHallQuestions(arr)
  } else {

    setChoiceUIActive(false)
    setMessageActive(true)
    setBackgroundImg("corpse")
    setMessage(scenes.autopsy2)
    // All three examined. Continue the scene here.
  }
}

  window.setGame(prev => ({
    ...prev,
    interaction: [

      createInteraction(
        "DESCRIPTION",
        [
          createAction()
        ]
      )
      {
        text: "DESCRIPTION",
        actions: [
        {
          message: [{ text: "" }],
          func: () => {
            setMessage([
              {
                text: "You reveal the face of Grace Orlean.",
func: () => {

setNpcImg("player")
setSpeaker("player")
}
              },
              {
              text: "\"A damn shame...\"",
              func: () => {
                setSpeaker("")
                setNpcImg("")
                continueExamination()
          }  }])

            setBackgroundImg("grace_face")
            setMessageActive(true)
            setChoiceUIActive(false)
            if (!arr.includes("face")) { arr.push("face") }

          },
          condition: () => true
        }]
      },
      {
  text: "Examine Body",
  actions: [
  {
    message: [{ text: "" }],
    func: () => {
      setMessage([

        {
          text:"You examine the body for signs of injury.",
          func:()=>{
            setSpeaker("player")
setNpcImg("player")
          }

        },
        {
        text: "\"She really took a beating... but nothing looks immediately life-threatening...\"",
        func: () => {
          setSpeaker("")
          setNpcImg("")
          continueExamination()
        }
      }])

      setBackgroundImg("grace_body")
      setMessageActive(true)
      setChoiceUIActive(false)
      if (!arr.includes("body")) { arr.push("body") }

    },
    condition: () => true
  }]
},
{
  text: "Examine Extremities",
  actions: [
  {
    message: [{ text: "" }],
    func: () => {
      setMessage([
        {
          text: "You check her arms and legs.",
          func: ()=>{
            setNpcImg("player")
            setSpeaker("player")
          }
        },
        {
        text: "\"Looks like she ran barefoot and even crawled away from her attacker...\"",
        func: () => {
          setSpeaker("")
          setNpcImg("")
continueExamination()
        }
      }])

      setBackgroundImg("grace_legs")
      setMessageActive(true)
      setChoiceUIActive(false)
      if (!arr.includes("legs")) { arr.push("legs") }

    },
    condition: () => true
  }]
}

    ]
  }))
  setBackgroundImg("corpse")
  setSpeaker("")
  setNpcImg("")
  setChoiceUIActive(true)
  setMessageActive(false)
  resetMessageIndex()
  setMessage([{ text: "You look across the faces in the crowd. Several People have their hand raised." }])

}
