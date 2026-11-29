import { triggerFlag, meetNpc, setMessage, setMessageActive, setChoiceUIActive, setNpcImg, setSpeaker, setInteractionUIActive, setToolsUIActive, setNpcLocation, completeQuest, addQuest, setBackgroundImg, passTime, examineBody } from "../../functions/game"




export const autopsy = [
  {
    text: "As you step into the lobby, the Sheriff catches your attention and waves you over.",
    func: () => {
      setNpcImg("drew")
      setSpeaker("drew")
    }
  },
  {
    text: "\"Oh for God's sake, sir! He's doing it in a hospital! It's indecent!\"",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"Drew, I can't say I like it either, but I understand these Agency men have their way of doing things. Now no more of that.\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"Sheriff. Deputy Drew.\"",
    func: () => {
      setNpcImg("drew")
      setSpeaker("")
      passTime(10)
    }
  },
  {
    text: "Deputy Drew looks at you in disgust.",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"Special Operative Wei, this is Dr. Devon Trey, the Head Physician here at the Hospital.\"",
    func: () => {
      setNpcImg("doctor")
      setSpeaker("doctor")
    },
  },
  {
    text: "\"Pleased to make your acquaintance. I'm also the coroner, though it's not a role I have to serve often.\"",
    func: () => {
      meetNpc("doctor")
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"Well, Doc, shall we get to it?\"",
    func: () => {
      setNpcImg("doctor")
      setSpeaker("doctor")
    }
  },
  {
    text: "\"Yes, you can follow me this way down to the morgue.\"",
    func: () => {
      setNpcImg("")
      setSpeaker("")
      passTime(60)
    }
  },
  {
    text: "Dr. Trey waves a card on a lanyard near the scanner by the door to the morgue. As you follow him down the stairs, you notice that the Sheriff and Deputy hang back for a moment.",
    func: () => {
      setBackgroundImg("morgue")
      passTime(120)
    }
  },
  {
    text: "You shiver as the temperature plummets and follow the doctor to a curtained off area.",
    func: () => {
      passTime(120)
    }
    
  },
  {
    text: "The Sheriff joins you shortly, but Deputy Drew seems to have remained upstairs.",
    func: () => {
      setBackgroundImg("corpse")
      passTime(120)
    }
  },
  
  {
    text: "Holding a clipboard, the doctor draws back the curtain to reveal a shrouded figure laid upon an examination table.",
    func: () => {
      setNpcImg("doctor")
      setSpeaker("doctor")
    }
  },
  
  
  {
    text: "\"Her name is Grace Orlean.\"",
  },
  {
    text: "\"Eighteen years old. Born and raised here and as far as I know, she never spent more than a few months away.\"",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"Near everyone in town knew her.\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"Family?\"",
    func: () => {
      setNpcImg("doctor")
      setSpeaker("doctor")
    }
  },
  {
    text: "\"Her parents live here in town. She was still in school. They identified the body early this morning.\"",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"Neither of them are handling it very well. We'll want to meet with them after they've had some time to process.\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"Ever any trouble with the law? Wrong crowd?\"",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"Never. She was a good girl. Very involved in the community, always helping out with things at her school and church. Heck, she was last year's Miss GoodWood!\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"Quite the reputation.\"",
    func: () => {
      setNpcImg("doctor")
      setSpeaker("doctor")
    }
  },
  {
    text: "\"The body was recovered shortly after sunrise. There's considerable bruising, some abrasions, but nothing that immediately tells us what happened...\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"Cause of death, undetermined...\"",
    func: () => {
      setNpcImg("doctor")
      setSpeaker("doctor")
    }
  },
  {
    text: "\"There are indications of asphyxiation, but I haven't ruled out other possibilities. I'll need more time.\"",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  {
    text: "\"She was found at the edge of Splitwood Lake, down in the Industrial District. We searched the surrounding area, but nothing turned up.\"",
    func: () => {
      setNpcImg("doctor")
      setSpeaker("doctor")
    }
  },
  {
    text: "Uh, yes... Go ahead.",
    func: ()=>{examineBody([])}
  },
  
  {
    text: "\"Sheriff, this case is now officially under the jurisdiction of The Agency.\"",
    func: () => {
      setNpcImg("sheriff")
      setSpeaker("sheriff")
    }
  },
  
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
  {
    text: "\"Alright, I'll go on ahead of you, it's... best if I get Drew up to speed in the cruiser.\"",
    func: () => {
      setNpcImg("player")
      setSpeaker("player")
    }
  },
  {
    text: "\"'Til this evening, Sheriff!\"",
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
    }
  },
  
  
  
  {
    text: "*Dossier Updated*",
    func: () => {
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