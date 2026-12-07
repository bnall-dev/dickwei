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

export const town_hall_meeting2 = [
  createMessage(
    "\"I'm afraid that's all the time we can spare for the moment. It's important that I begin my investigation and that you all return safely to your homes. Thank you for your time.\"",
    () => {
      setNpcImg('player');
      setSpeaker('player');
      passTime(60);
    }
  ),
];
