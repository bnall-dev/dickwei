import React from 'react';
import ReactDOM from 'react-dom';

import {
    setBackgroundImg,
    setPlayerLocation,
    setMessage,
    createMessage,
    triggerFlag,
    setNpcLocation,
    completeQuest,
    addQuest,
    playerGetItem
} from '../functions/game';

function DevUI() {
    const game = window.getGame();

    const indentStyle = { paddingLeft: '1em' };

    function FlagsList(cat, obj) {
        const flags = game[cat][obj].flags;

        return Object.entries(flags).map(([flag, value]) => (
            <span key={flag} style={indentStyle}>
                <input
                    type="checkbox"
                    checked={value}
                    onChange={e =>
                        triggerFlag(cat, obj, flag, e.target.checked)
                    }
                />
                {flag}
            </span>
        ));
    }

    function ObjectsList(objArr) {
        return objArr.map(obj => {
            const object = game.objects[obj];

            return (
                <details key={obj} style={indentStyle}>
                    <summary>{object.name}</summary>

                    <details style={indentStyle}>
                        <summary>FLAGS</summary>
                        {FlagsList('objects', obj)}
                    </details>
                </details>
            );
        });
    }
    
    function NpcsList(npcArr) {
    return npcArr.map(npc => {
        const npcObj = game.npcs[npc];
        
        return (
            <details key={npc} style={indentStyle}>
                    <summary>{npcObj.name}</summary>

                    <details style={indentStyle}>
                        <summary>FLAGS</summary>
                        {FlagsList('npcs', npc)}
                    </details>
                </details>
        );
    });
}

    function ItemsList(itemArr) {
        return itemArr.map(item => {
            const itemObj = game.items[item];

            return (
                <details key={item} style={indentStyle}>
                    <summary>{itemObj.name}</summary>

                    <details style={indentStyle}>
                        <summary>FLAGS</summary>
                        {FlagsList('items', item)}
                    </details>
                </details>
            );
        });
    }

    function LocationsList(locationArr) {
        return locationArr.map(location => (
            <div key={location} style={indentStyle}>
                {game.locations[location].name}
            </div>
        ));
    }

    const QuestList = Object.values(game.quests).map(q => {
        const SubquestList = Object.values(q.subquests).map(sq => (
            <div key={sq.id} style={indentStyle}>
                {sq.id}

                <input
                    type="radio"
                    name={`${sq.id}_subquestStatus`}
                    value="active"
                    checked={sq.active}
                    onChange={() => {}}
                />

                <input
                    type="radio"
                    name={`${sq.id}_subquestStatus`}
                    value="complete"
                    onChange={() => {}}
                />

                <input
                    type="radio"
                    name={`${sq.id}_subquestStatus`}
                    value="failed"
                    onChange={() => {}}
                />
            </div>
        ));

        return (
            <details key={q.id} style={indentStyle}>
                <summary>
                    {q.id}

                    <input
                        type="radio"
                        name={`${q.id}_questStatus`}
                        value="active"
                        checked={q.active}
                        onChange={() => addQuest(q.id)}
                    />

                    <input
                        type="radio"
                        name={`${q.id}_questStatus`}
                        value="complete"
                        onChange={() => completeQuest(q.id)}
                    />

                    <input
                        type="radio"
                        name={`${q.id}_questStatus`}
                        value="failed"
                        onChange={() => {}}
                    />
                </summary>

                {SubquestList}
            </details>
        );
    });

    function updatePlayer(updater) {
        window.setGame(prev => ({
            ...prev,
            player: {
                ...prev.player,
                ...updater(prev.player)
            }
        }));
    }

    function removeCig() {
        updatePlayer(player => ({
            cigs: Math.max(0, player.cigs - 1)
        }));
    }

    function addCig() {
        updatePlayer(player => ({
            cigs: Math.min(20, player.cigs + 1)
        }));
    }

    function updateDay(amount) {
        window.setGame(prev => ({
            ...prev,
            day: Math.min(31, Math.max(1, prev.day + amount))
        }));
    }

    function goNextDay() {
        updateDay(1);
    }

    function goPrevDay() {
        updateDay(-1);
    }

    function toggleDayTime() {
        window.setGame(prev => ({
            ...prev,
            dayTime: prev.dayTime === 'am' ? 'pm' : 'am'
        }));
    }
    
    function changeCig(sec){
        var newCig = game.player.currentCig + sec
        if (newCig > 1440) newCig = 1440
        
        updatePlayer(player => ({
    currentCig: newCig
}))
        
    }

    const LocationOptions = Object.values(game.locations).map(loc => (
        <option key={loc.id} value={loc.id}>
            {loc.name}
        </option>
    ));

    const NpcOptions = Object.values(game.npcs).map(npc => (
        <option key={npc.id} value={npc.id}>
            {npc.name}
        </option>
    ));

    const ItemOptions = Object.values(game.items).map(item => (
        <option key={item.id} value={item.id}>
            {item.name}
        </option>
    ));

    const currentLocation = game.locations[game.player.location];

    const weekday = Object.values(game.weekDays).find(
        d => d.day === game.day % 7
    );

    return (
        <div className={`DevWrapper ${window.getGame().devUIActive ? 'active' : ''}`}>
        <div
            className="DevUI"
            
        >
            <span>CURRENT DAY: {game.day}</span>

            <span>
                CURRENT WEEKDAY: {weekday.name} {game.dayTime}
            </span>

            <div>
                <button onClick={goPrevDay}>
                    DAY -
                </button>

                <button onClick={goNextDay}>
                    DAY +
                </button>

                <button onClick={toggleDayTime}>
                    AM/PM
                </button>
            </div>

            <span>
                CIGS IN PACK: {game.player.cigs}

                <button onClick={removeCig}>
                    —
                </button>

                <button onClick={addCig}>
                    +
                </button>
            </span>

            <span>
                CIGARETTE: {game.player.currentCig}
                <button onClick={()=>{changeCig(-100)}}>
                    — 100
                </button>
                <button onClick={()=>{changeCig(-10)}}>
                    — 10
                </button>
                <button onClick={()=>{changeCig(10)}}>
                    + 10
                </button>
                <button onClick={()=>{changeCig(100)}}>
                    + 100
                </button>
                
                
            </span>

            <details>
                <summary>
                    CURRENT LOCATION: {currentLocation.name}
                </summary>

                <details style={indentStyle}>
                    <summary>FLAGS</summary>
                    {FlagsList('locations', currentLocation.id)}
                </details>

                <details style={indentStyle}>
                    <summary>EXITS</summary>
                    {LocationsList(currentLocation.subLocations)}
                </details>

                <details style={indentStyle}>
                    <summary>OCUPANTS</summary>

                    {NpcsList(
                        Object.keys(game.npcs).filter(
                            npc => game.npcs[npc].location === game.player.location
                        )
                    )}
                </details>
                
                <details style={indentStyle}>
                    <summary>OBJECTS</summary>

                    {ObjectsList(
                        Object.keys(game.objects).filter(
                            obj => game.objects[obj].location === game.player.location
                        )
                    )}
                </details>
            </details>

            <details>
                <summary>QUESTS</summary>
                {QuestList}
            </details>

            <details>
                <summary>INVENTORY</summary>
                {ItemsList(game.player.inventory)}
            </details>

            <div>
                <select id="ItemSelect" defaultValue="">
                    <option value="" disabled>
                        Add Item
                    </option>

                    {ItemOptions}
                </select>

                <button
                    onClick={() =>
                        playerGetItem(
                            document.getElementById('ItemSelect').value
                        )
                    }
                >
                    Add
                </button>
            </div>

            <div>
                <select id="PlayerLocationSelect" defaultValue="">
                    <option value="" disabled>
                        Set Player Location
                    </option>

                    {LocationOptions}
                </select>

                <button
                    onClick={() => {
                        const locationId = document.getElementById(
                            'PlayerLocationSelect'
                        ).value;

                        setPlayerLocation(locationId);

                        setMessage([
                            createMessage(
                                game.locations[locationId].displayText
                            )
                        ]);

                        setBackgroundImg(locationId);
                    }}
                >
                    Go
                </button>
            </div>

            <div>
                <select id="NpcSelect" defaultValue="">
                    <option value="" disabled>
                        Set NPC
                    </option>

                    {NpcOptions}
                </select>

                <select id="NpcLocationSelect" defaultValue="">
                    <option value="">
                        Scheduled Location
                    </option>

                    {LocationOptions}
                </select>

                <button
                    onClick={() =>
                        setNpcLocation(
                            document.getElementById('NpcSelect').value,
                            document.getElementById('NpcLocationSelect').value
                        )
                    }
                >
                    Go
                </button>
            </div>
            <details>
                <summary>NPCS</summary>
                {NpcsList(Object.keys(game.npcs))}
            </details>
            <details>
                <summary>OBJECTS</summary>
                {ObjectsList(Object.keys(game.objects))}
            </details>
            <details>
                <summary>ITEMS</summary>
                {ItemsList(Object.keys(game.items))}
            </details>
        </div></div>
    );
}

export default DevUI;