import './Modifiers.css'

export default function Modifiers(props){
    return(
        <div className='subContainer' id='modifiers'>
            <h2 id='modifierName'>{props.modifier}</h2>
            <p id='modifierDescription'>{props.description}</p>

            <h3 id='trialRewardsTitle'>Trial Rewards: </h3>
            <p id='trialRewards'>🪙{props.trialRewards.cash}, 🔵{props.trialRewards.exp}xp</p>

            <h3 id='modifierRewardsTitle'>Modifier rewards: </h3>
            <p id='modifierRewards'> {props.modifierRewards}</p>
        </div>
    )
}