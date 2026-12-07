import React from 'react';
import ReactDOM from 'react-dom';

import {setBackgroundImg, setPlayerLocation, setMessage, createMessage, triggerFlag} from '../functions/game'

function DevUI() {
  

    function ObjectsList(objArr) {
        
        return objArr.map((obj, i)=> {
           
            const object = window.getGame().objects[obj]
            return (<details key = {i}  style = {{paddingLeft : "1em"}}>
                <summary>{object.name}</summary>
                <details style = {{paddingLeft : "1em"}}>
                        <summary>FLAGS</summary>
                        {FlagsList("objects", obj)}
                    </details>
            </details>)
        })
    }


    
    function FlagsList(cat, obj) {
        return Object.values(window.getGame()[cat][obj].flags).map((o, i)=> {
            return <span style = {{paddingLeft : "1em"}}>
                <input type = "checkbox" checked = {o} onChange = {e=>{
                    triggerFlag(cat, obj, Object.keys(window.getGame()[cat][obj].flags)[i],e.target.checked)
                }} />
                {Object.keys(window.getGame()[cat][obj].flags)[i]} 
             </span>
        })
    }

    function ItemsList(itemArr) {
        return itemArr.map((item, i)=> {
            const itemObj = window.getGame().items[item]
            return (<details style = {{paddingLeft : "1em"}} key = {i}>
                 <summary>
                    {itemObj.name}
                    </summary>
                    <details style = {{paddingLeft : "1em"}}>
                        <summary>FLAGS</summary>
                        {FlagsList("items", item)}
                    </details>
            </details>)
        })
    }

     function LocationsList(locationArr) {
        return locationArr.map((location, i)=> {
            const locationObj = window.getGame().locations[location]
            return <div style = {{paddingLeft : "1em"}}>{locationObj.name}</div>
        })
    }

    function goNextDay() {
        window.setGame(prev=>({...prev,
            day: prev.day != 31 ? prev.day + 1 : prev.day
        }))
    }
    function goPrevDay() {
        window.setGame(prev=>({...prev,
            day: prev.day != 1 ? prev.day - 1 : prev.day
        }))
    }
     function toggleDayTime() {
        window.setGame(prev=>({...prev,
            dayTime: prev.dayTime == 'am' ? 'pm' : 'am'
        }))
    }

   const LocationOptions = Object.values(window.getGame().locations).map((loc,i) =><option key = {i} value = {loc.id}>
    {loc.name}
   </option>) 

  return (
    <div className = "DevUI"
      style={{
        visibility:
          window.getGame().devUIActive == true ? 'visible' : 'hidden',
      }}
     
    >
        <span>CURRENT DAY: {window.getGame().day}</span>
        <span>CURRENT WEEKDAY: {Object.values(window.getGame().weekDays).find(d=> d.day == window.getGame().day % 7).name} {window.getGame().dayTime}</span>
        <details><summary>CURRENT LOCATION: {window.getGame().locations[window.getGame().player.location].name}</summary>
  <details style = {{paddingLeft : "1em"}}>
                        <summary>FLAGS</summary>
                        {FlagsList("locations", window.getGame().locations[window.getGame().player.location].id)}
                    </details>
                    <details style = {{paddingLeft : "1em"}}>
                        <summary>EXITS</summary>
                        {LocationsList(window.getGame().locations[window.getGame().player.location].subLocations)}
                    </details>
                    <details style = {{paddingLeft : "1em"}}>
                        <summary>OBJECTS</summary>
                        {ObjectsList(Object.keys(window.getGame().objects).filter(o => window.getGame().objects[o].location == window.getGame().player.location))}
                    </details>
  </details>
        <details>
            <summary>INVENTORY</summary>
            {ItemsList(window.getGame().player.inventory)}
        </details>
        <div>
            <button onClick={goPrevDay}>
                DAY -
            </button>
             <button onClick = {goNextDay}>
                DAY +
            </button>
            <button onClick={toggleDayTime}>
                AM/PM
            </button>
      
      
             
        </div>
      <div>
        <select id = "PlayerLocationSelect" defaultValue = "">
 <option value = ""  disabled>Set Player Location</option>
                {LocationOptions}
            </select>
            <button onClick = {()=>{
                setPlayerLocation(document.getElementById("PlayerLocationSelect").value)
                setMessage(
                    [
                        createMessage(window.getGame().locations[document.getElementById("PlayerLocationSelect").value].displayText)
                    ]
                )
                setBackgroundImg(document.getElementById("PlayerLocationSelect").value)
            }}>Go</button>
      </div>
       
    </div>
  );
}

export default DevUI;
