import React from 'react'

const Button = ({ onClick, isRolling }) => {
  return (
    <div>
      <button 
        onClick={onClick}
        style={{
          backgroundColor: "black",
          color: "white",
          padding: "10px 20px",
          fontSize: "1.2rem",
          border: "none",
          borderRadius: "5px",
          cursor: isRolling ? "not-allowed" : "pointer",
          opacity: isRolling ? 0.7 : 1
        }}
      >
        {isRolling ? "Rolling..." : "Roll Dice"}
      </button>
    </div>
  )
}

export default Button