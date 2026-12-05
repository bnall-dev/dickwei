import { triggerFlag, meetNpc, setMessage, setMessageActive, setChoiceUIActive, setNpcImg, setSpeaker, setInteractionUIActive, setToolsUIActive, setNpcLocation, completeQuest, addQuest, setBackgroundImg, passTime, examineBody, createMessage, playerGetItem, setCancelUI } from "../../functions/game"

export const autopsy2 = [
  createMessage(
    "You finally examine the hands. You take a cursory look at the right hand, but take a deep breath before uncovering the left, bracing in expectation.",
    ()=>{
      setNpcImg("player")
      setSpeaker("player")
    }
  ),
  createMessage(
    "*Consistent so far... Could it be...?*",
    ()=>{
      setNpcImg("")
      setSpeaker("")
      setBackgroundImg("grace_hand")
    }
  ),
  createMessage(
    "You reveal Grace's left hand.",
    ()=>{
      setSpeaker("player")
      setNpcImg("player")
    }
  ),
  createMessage(
    "\"Oh!... huh... I guess not...\"",
  ),
  createMessage(
    "\"Say, Doc... Did you miss something here?\"",
    ()=>{
      setSpeaker("doctor")
      setNpcImg("doctor")
    }
  ),
  createMessage(
    "\"Ah... the ring... Yes, well it... just didn't feel right...\""
  ),
  createMessage(
    "\"You see... I understand that Grace wore that ring as what some of the young ladies call a 'Purity Ring.' A symbol of commitment to waiting for... well, true love, as they say.\""
  ),
  createMessage(
    "\"I started to remove it, but I suddenly got this feeling... She never took it off... Maybe it was meant to stay there...\"",
    ()=> {
  setNpcImg("player")
  setSpeaker("player")
}
  ),
  createMessage(
    "\"A commitment to true love, huh? Pretty admirable. Well, I think you're right, Doc. She's been through enough, no need to take even more from her.",
      
    () => {
      setNpcImg("doctor")
      setSpeaker("doctor")
    }
  ),
  createMessage(
    "\"Actually, I did see her remove it once briefly, before a routine physical. It had an inscription... It said...\"",
    () => {
  setNpcImg("")
  setSpeaker("")
}
  
  ),
  createMessage(
    "\"'. . .'\""
      
    
  ),
createMessage(
  "As he says the words, your blood runs cold.",

),
createMessage(
  "You suddenly grasp Grace's left hand and begin removing the ring from her finger.",
  () => {
    setSpeaker("doctor")
    setNpcImg("doctor")
  }
),
createMessage(
  "\"Operative Wei!! But you just said—\"",
  () => {
    setSpeaker("")
    setNpcImg("")
  }),
  createMessage(
  "You feel an overwhelming sense of dread as the ring seems to cling to the finger.",
  () => {
    setBackgroundImg("grace_scar")
  }
),
createMessage(
  "It finally comes loose.",
  () => {
    setSpeaker("doctor")
    setNpcImg("doctor")
  }
),
createMessage(
  "\"Good God!\"",
  () => {
    setSpeaker("player")
    setNpcImg("player")
  }
),
createMessage(
  "*There it is! But this isn't right...*",
  () => {
    setSpeaker("")
    setNpcImg("")
  }
),
createMessage(
  "Your own fingers tremble as you turn the ring and your eyes find the words inscribed inside the band.",
  () => {
    setBackgroundImg("purity_ring")
  }
),
createMessage(
  "'O N E  \u00A0F L E S H'",
  () => {
    setBackgroundImg("morgue")
    setSpeaker("player")
    setNpcImg("player")
  }
),
createMessage(
  "\"Sheriff, this case is officially under the jurisdiction of The Agency!\"",
  () => {
    setSpeaker("sheriff")
    setNpcImg("sheriff")
  }
),

  
  {
    text: "\"You mean to say you're taking command?\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"I'm afraid so. Now, it's best we go ahead and get on the same page here.\""
  },
  {
    text: "\"I'm certainly not here to ruffle any feathers, but I have a way of doing things and I will need you to respect that.\"",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"I see...\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"However, I think you'll find my demands to be amenable. Moving forward, I shall be conducting my investigation solo. There will certainly be times when I will request your direct assistance or delegate certain tasks...\"",
    
  },
  {
    text: "\"But outside of that, the most helpful thing you can do— and I say this with utmost respect and appreciation— is to stay out of my way and allow me to work.\"",
    func: () => {
      setSpeaker("")
      setNpcImg("sheriff")
      passTime(120)
    }
  },
  {
    text: "The sheriff mulls this over in silence.",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"I fully understand your trepidation, but I assure you, I employ several methods that you may find to be as unorthodox as they are effective... Experience has taught me more than once that it is simpler this way.\"",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"Hmm...\""
  },
  {
    text: "\"... Very Well. I won't get in your way.\"",
    func: () => {
      setSpeaker("player")
      setNpcImg("player")
    }
    
  },
  {
    text: "\"... Really?\""
  },
  {
    text: "\"I've come to expect more pushback on that.\"",
    func: () => {
      setSpeaker("sheriff")
      setNpcImg("sheriff")
    }
  },
  {
    text: "\"I imagine so, Special Operative. But I've come to understand how these matters work and I'm not inclined to indulge my ego.\""
  },
  {
    text: "\"Frankly, I think this all might be beyond my scope. This kind of thing doesn't happen in GoodWood. I'm happy for your assistance.\""
  },
  {
    text: "\"... Drew is going to have a fit, but I'll make sure he doesn't impede your work.\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"Make no mistake, Deputy Bernard's contributions will be tantamount in solving this case, as will yours.\""
  },
  {
    text: "\"And I will keep you as informed as I can. I understand how important this community is to you all.\"",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"That would go a long way. So... Shall we leave you to it then?\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"Not at all Sheriff! I am ready to delegate your first tasks.\""
  },
  {
    text: "\"It is extremely important that everyone in town understand the severity of the situation.\""
  },
  {
    text: "\"I'd like you to gather as many parents and prominent figures as you can so that I can speak to them publically.\"",
    func: () => {
      setSpeaker("sheriff")
      setNpcImg("sheriff")
    }
  },
  {
    text: "\"That will take some time, but we should be able to get a crowd by this evening. We'll open up the Town Hall.\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"I knew I could count on you, Sheriff! I only ask that you keep what you've seen here to yourself for the time being. That goes for you too, Doctor!\"",
    func: () => {
      setNpcImg("doctor")
      setSpeaker("")
    }
  },
  {
    text: "The doctor straightens up as though suddenly remembering he was there.",
    func: () => {
      setSpeaker("doctor")
    }
  },
  {
    text: "\"Oh!... Of course. Uh, as for... Grace...\"",
    func: () => {
      setSpeaker("player")
      setNpcImg("player")
    }
  },
  {
    text: "\"Go ahead and finish the autopsy as you normally would. I'd like a copy of the report as soon as possible.\""
  },
  {
    text: "\"Same for you, Sheriff. Feel free to conduct any interviews or searches as you see fit and let me know if anything comes up.\"",
    func: () => {
      setSpeaker("sheriff")
      setNpcImg("sheriff")
    }
  },
  createMessage(
    "\"Alright, I'll go on ahead of you, it's... best if I get Drew up to speed in the cruiser.\""
  ),
  {
    text: "\"By the way, if you're going to be in town for a while, you'll want a place to stay. You'll be comfortable at the Cascadian, here in the Municipal District.\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"I'll be sure to stop by. 'Til this evening, Sheriff!\"",
    func: () => {
      setSpeaker("")
      setNpcImg("")
      passTime(180)
    }
  },
  {
    text: "Sheriff Hayter tips his hat in salute and returns up the stairs.",
    func: () => {
      passTime(30)
      
       playerGetItem("purity_ring")
       setNpcLocation("sheriff", "town_hall")
       setNpcLocation("drew", "town_hall")
       addQuest("old_wounds")
    }
  },{
  text: "*Obtained Purity Ring*",
  
},
  
  
  
  {
    text: "*Dossier Updated*",
    func: ()=>{
      setCancelUI(true)
      setInteractionUIActive(true)
      setToolsUIActive(true)
      setMessageActive(false)
      setChoiceUIActive(false)
      completeQuest("autopsy")
      setNpcLocation("concierge", "")
      setNpcLocation("doctor", "morgue")
      completeQuest("autopsy")
      addQuest("town_hall_meeting")
      setMessage([{ text: window.getGame().locations.morgue.displayText }])
      
    }
  }
  
]