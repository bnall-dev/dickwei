import {
  setNpcImg,
  setSpeaker,
  createMessage,
  passTime,
  setBackgroundImg,
  setPlayerLocation,
  setCancelUI,
  townHallTakeQuestions,
} from '../../functions/game';

export const town_hall_meeting = [
  createMessage(
    'As you approach the Town Hall, you observe several people filing into the building. Deputy Drew stands by the door.',
    () => {
      setNpcImg('drew');
      setSpeaker('drew');
      passTime(60);
    }
  ),
  createMessage(
    'Upon seeing you he stiffens up and waits for the door to close.'
  ),
  createMessage('"Took you long enough. Get lost, Dick?"', () => {
    setSpeaker('');
    passTime(10);
  }),
  createMessage(
    'You wink at him and as you reach for the door, he grabs your arm roughly.',
    () => {
      setSpeaker('player');
    }
  ),
  createMessage(
    '"Drew, we both know that\'s a bad idea. And please, call me Richard."',
    () => {
      setNpcImg('');
      setSpeaker('drew');
      passTime(10);
    }
  ),
  createMessage('Deputy drew fumes, but he immediately lets go.', () => {
    setSpeaker('drew');
  }),
  createMessage(
    '"Look you, whatever your name is! Let\'s get a few things straight."'
  ),
  createMessage(
    '"The only person I take orders from is Sheriff Hayter. So don\'t get the wrong idea just because I do something you tell me to."'
  ),
  createMessage('"I\'m following his orders, not yours."', () => {
    setSpeaker('player');
    setNpcImg('player');
  }),
  createMessage('"I can appreciate the logic there, Drew."'),
  createMessage('*I really can...*', () => {
    setSpeaker('drew');
    setNpcImg('drew');
  }),
  createMessage(
    '"And you know why? Because I\'m a good cop! I do things by the book! The well being of this town means something to me!"'
  ),
  createMessage(
    '"But that also means I\'m willing to die putting an end to anything that threatens it!"'
  ),
  createMessage(
    "\"So go ahead on in. Do your job, if that's what you're here to do. But I've got my eyes on you.\"",
    () => {
      setSpeaker('player');
      setNpcImg('player');
    }
  ),
  createMessage('"..."'),
  createMessage('"You know what, Drew? You just might be alright."', () => {
    setSpeaker('');
    setNpcImg('drew');
    passTime(120);
  }),
  createMessage('Drew spits.', () => {
    setPlayerLocation('town_hall');
    setBackgroundImg('town_hall');
    setNpcImg('');
    passTime(30);
  }),
  createMessage(
    "He doesn't interfere as you enter the Town Hall, where you see a large crowd has gathered and is settling into the seats in the auditorium.",
    () => {
      passTime(30);
    }
  ),

  createMessage(
    'An uneasy din permeates the atmosphere. Men murmur and mothers with frightened expressions hold their children tight. Several high school age girls cry quietly.',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage('"It looks like the word is out."', () => {
    setNpcImg('');
    setSpeaker('');
    passTime(30);
  }),
  createMessage(
    'You spot the Sheriff near the stage, speaking with a man wearing an eyepatch. You approach them.',
    () => {
      setSpeaker('sheriff');
      setNpcImg('sheriff');
    }
  ),
  createMessage(
    '"Here he is now. Mayor Hawthorne, this is Special Operative Wei."'
  ),
  createMessage(
    'You seat yourself at the table on stage and give the microphone a light tap, addressing the crowd.',
    () => {
      setNpcImg('player');
      setSpeaker('player');
    }
  ),
  createMessage(
    '"People of GoodWood, my name is Richard Wei and I am a Special Operative with The Agency. I am here because, as you may already know, a homicide has occurred in your town."'
  ),
  createMessage(
    '"Circumstances surrounding the killing suggest that the case may be connected to matters already under investigation by The Agency. Naturally, I cannot expand on the specifics, but there is a significant likelihood that this is not an isolated incident and more lives may be in danger."'
  ),
  createMessage(
    '"I will be conducting an investigation in coordination with the Sheriff to put this matter to rest. I ask that you all cooperate and provide any information that may help bring justice to Grace."'
  ),
  createMessage(
    '"I\'m sure you have many questions. I\'d prefer not to keep you all from your homes for too long, but we have time for a few. Please keep them relevant. Hands?"',
    () => {
      setCancelUI(false);
      townHallTakeQuestions([]);
    }
  ),
];
