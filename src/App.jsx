import Tracker from "./components/Tracker"
import Header from "./components/Header"
import Modifiers from "./components/Modifiers"

export default function App(){
  const MODIFIER_INFO = {
    Speedy:      { description: 'Enemies move faster.', effect: '+Speed', rewardBoost: '+25%', trialReward: { cash: 1250, exp: 250 } },
    Glass:       { description: 'Enemies have reduced health.', effect: '-Health', rewardBoost: '+5%', trialReward: { cash: 945, exp: 210 } },
    Quarantine:  { description: 'Restricted placement/zones.', effect: 'Zone limit', rewardBoost: '+20%', trialReward: { cash: 1200, exp: 222 } },
    Fog:         { description: 'Reduced visibility on the map.', effect: '-Visibility', rewardBoost: '+20%', trialReward: { cash: 1200, exp: 222 } },
    Limitation:  { description: 'Limits on tower placement or upgrades.', effect: 'Placement cap', rewardBoost: '+30%', trialReward: { cash: 990, exp: 220 } },
    Flying:      { description: 'More flying enemies appear.', effect: '+Flying enemies', rewardBoost: '+15%', trialReward: { cash: 1150, exp: 230 } },
    Jailed:      { description: 'Certain towers restricted.', effect: 'Tower lock', rewardBoost: '+20%', trialReward: { cash: 1200, exp: 240 } },
    Exploding:   { description: 'Enemies explode on death.', effect: 'AoE on death', rewardBoost: '+10%', trialReward: { cash: 1100, exp: 203 } },
    Inflation:   { description: 'Costs increased.', effect: '+Cost', rewardBoost: '+30%', trialReward: { cash: 1300, exp: 260 } },
    Committed:   { description: 'Cannot sell towers once placed.', effect: 'No selling', rewardBoost: '+10%', trialReward: { cash: 1080, exp: 240 } },
    Hidden:      { description: 'More hidden/invisible enemies.', effect: '+Hidden enemies', rewardBoost: '+10%', trialReward: { cash: 1100, exp: 220 } },
    Broke:       { description: 'Reduced starting/earned cash.', effect: '-Cash', rewardBoost: '+30%', trialReward: { cash: 1300, exp: 260 } },
    Healthy:     { description: 'Enemies have increased health.', effect: '+Health', rewardBoost: '+30%', trialReward: { cash: 1300, exp: 260 } }
  }


  return (
    <>
      <Header />
      <Tracker MODIFIER_INFO = {MODIFIER_INFO}/>

      <div className='container' id='modifierContainer'>
        {Object.keys(MODIFIER_INFO).map((modifier) => (
            <Modifiers
                key={modifier}
                modifier={modifier}
                description={MODIFIER_INFO[modifier].description}
                trialRewards={MODIFIER_INFO[modifier].trialReward}
                modifierRewards={MODIFIER_INFO[modifier].rewardBoost}
            />
        ))}
      </div>
    </>
  )
}