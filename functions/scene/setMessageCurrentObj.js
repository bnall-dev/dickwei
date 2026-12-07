import { setMessage } from '../game';

export function setMessageCurrentObj() {
  const msg = window.getGame().sceneActive
    ? [{ text: window.getGame().currentObj.displayText }]
    : [
        {
          text:
            window.getGame().currentObj.type == 'location'
              ? window.getGame().currentObj.interactText[
                  window.getGame().player.location
                ]
              : window.getGame().currentObj.interactText,
        },
      ];
  setMessage(msg);
}
