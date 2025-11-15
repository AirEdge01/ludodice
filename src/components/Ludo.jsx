import React from "react";

function Dice({ number }) {
  return (
    <div className="dice">
      <img src={require(`../assets/dice${number}.png`)} alt={`Dice ${number}`} />
    </div>
  );
}

export default Dice;