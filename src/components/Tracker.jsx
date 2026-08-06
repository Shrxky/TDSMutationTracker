import { useState, useEffect } from 'react';
import './Tracker.css'

export default function Tracker() {
    const PIVOT_DATE = "2026-08-06"; // YYYY-MM-DD
    const PIVOT_HOUR = 22;           // 0-23
    const PIVOT_MODIFIER = 'Exploding';

    // Fill in accurate descriptions/effects for each — placeholders below
    const MODIFIER_INFO = {
        Speedy:      { description: 'Enemies move faster.', effect: '+Speed' },
        Glass:       { description: 'Enemies have reduced health.', effect: '-Health' },
        Quarantine:  { description: 'Restricted placement/zones.', effect: 'Zone limit' },
        Fog:         { description: 'Reduced visibility on the map.', effect: '-Visibility' },
        Limitation:  { description: 'Limits on tower placement or upgrades.', effect: 'Placement cap' },
        Flying:      { description: 'More flying enemies appear.', effect: '+Flying enemies' },
        Jailed:      { description: 'Certain towers restricted.', effect: 'Tower lock' },
        Exploding:   { description: 'Enemies explode on death.', effect: 'AoE on death' },
        Inflation:   { description: 'Costs increased.', effect: '+Cost' },
        Committed:   { description: 'Cannot sell towers once placed.', effect: 'No selling' },
        Hidden:      { description: 'More hidden/invisible enemies.', effect: '+Hidden enemies' },
        Broke:       { description: 'Reduced starting/earned cash.', effect: '-Cash' },
        Healthy:     { description: 'Enemies have increased health.', effect: '+Health' },
    };

    const MODIFIERS = Object.keys(MODIFIER_INFO);

    function hoursSinceAnchor(now = new Date()) {
        const anchor = new Date(`${PIVOT_DATE}T${String(PIVOT_HOUR).padStart(2, '0')}:00:00`);
        const diffMs = now - anchor;
        return diffMs / (1000 * 60 * 60);
    }

    function getModifierIndex(now = new Date()) {
        const hours = Math.floor(hoursSinceAnchor(now));
        const modifiersSince = Math.floor(hours / 3);

        const PIVOT_INDEX = MODIFIERS.indexOf(PIVOT_MODIFIER);
        const len = MODIFIERS.length;
        return ((PIVOT_INDEX + modifiersSince) % len + len) % len;
    }

    function getCurrentModifier(now = new Date()) {
        return MODIFIERS[getModifierIndex(now)];
    }

    function getNextModifier(now = new Date()) {
        const len = MODIFIERS.length;
        const nextIndex = (getModifierIndex(now) + 1) % len;
        return MODIFIERS[nextIndex];
    }

    // returns ms remaining until the next 3-hour boundary from the pivot
    function msUntilNextRotation(now = new Date()) {
        const hours = hoursSinceAnchor(now);
        const hoursIntoCurrentBlock = ((hours % 3) + 3) % 3; // handle negative case too
        const hoursRemaining = 3 - hoursIntoCurrentBlock;
        return hoursRemaining * 60 * 60 * 1000;
    }

    function formatDuration(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return `${h}h ${m}m ${s}s`;
    }

    const [currentModifier, setCurrentModifier] = useState(() => getCurrentModifier());
    const [nextModifier, setNextModifier] = useState(() => getNextModifier());
    const [timeRemaining, setTimeRemaining] = useState(() => msUntilNextRotation());

    useEffect(() => {
        const update = () => {
            const now = new Date();
            setCurrentModifier(getCurrentModifier(now));
            setNextModifier(getNextModifier(now));
            setTimeRemaining(msUntilNextRotation(now));
        };

        update();
        // tick every second so the countdown is smooth
        const interval = setInterval(update, 1000);

        return () => clearInterval(interval);
    }, []);

    const currentInfo = MODIFIER_INFO[currentModifier];
    const nextInfo = MODIFIER_INFO[nextModifier];

    return (<>
        <div className = 'container'>
            <div className='subContainer'>
                <h2>Current Modifier: <label className='modifier'>{currentModifier}</label></h2>
                <p>{currentInfo.description}</p>
                <p><strong>Effect:</strong> {currentInfo.effect}</p>
            </div>
            
            <div className='subContainer'>
                <h3>Next Modifier: <label className='modifier'>{nextModifier}</label></h3>
                <p>{nextInfo.description}</p>
            </div>

            
        </div>
        
        <p className='rotateTime'>Rotates in: <label className='modifier'>{formatDuration(timeRemaining)}</label></p>
        </>
    );
}