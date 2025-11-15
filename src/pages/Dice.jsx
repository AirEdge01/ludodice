import React, { useState } from 'react'
import dice1 from '../assets/dice1.png'
import dice2 from '../assets/dice2.png'
import dice3 from '../assets/dice3.png'
import dice4 from '../assets/dice4.png'
import dice5 from '../assets/dice5.png'
import dice6 from '../assets/dice6.png'
import Button from '../components/Button'
import './Dice.css'

const Dice = () => {
  const diceImages = [dice1, dice2, dice3, dice4, dice5, dice6];
  const [firstDice, setFirstDice] = useState(dice1);
  const [secondDice, setSecondDice] = useState(dice5);
  const [isRolling, setIsRolling] = useState(false);

  const rollDice = () => {
    if (isRolling) return; // prevent multiple rolls while animating
    
    setIsRolling(true);
    
    // After animation completes (0.8s), update dice and allow new rolls
    setTimeout(() => {
      const firstIndex = Math.floor(Math.random() * 6);
      const secondIndex = Math.floor(Math.random() * 6);
      setFirstDice(diceImages[firstIndex]);
      setSecondDice(diceImages[secondIndex]);
      setIsRolling(false);
    }, 800);
  };

  return (
    <div className="dice-container">
      <h1> AirEdge Ludo Dice Roll </h1>
      <div className="dice-wrapper">
        <img 
          src={firstDice}
          alt="first dice" 
          className={`dices ${isRolling ? 'rolling' : ''}`}
          />
        <img 
          src={secondDice}
          alt="second dice" 
          className={`dices ${isRolling ? 'rolling' : ''}`}
        />
      </div>
      <Button onClick={rollDice} isRolling={isRolling} />
    </div>
  );
}

export default Dice;
