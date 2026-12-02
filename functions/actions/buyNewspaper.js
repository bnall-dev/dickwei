export function buyNewspaper(){
  

 window.setGame(prev => ({
   ...prev,
   player: {
     ...prev.player,
     cents: prev.player.cents - 50
   },
   documents: {
     ...prev.documents,
     newspaper: {
       ...prev.documents.newspaper,
       active: true,
       editions: [
         ...prev.documents.newspaper.editions,
         window.getGame().day
       ]
     }
   }
 }))
}