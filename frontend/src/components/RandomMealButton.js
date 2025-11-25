import React from 'react';
import './RandomMealButton.css';

const RandomMealButton = ({ onClick, loading }) => {
  return (
    <button
      className="random-meal-btn"
      onClick={onClick}
      disabled={loading}
    >
      <span className="dice-icon">🎲</span>
      {loading ? 'Finding...' : 'Surprise Me!'}
    </button>
  );
};

export default RandomMealButton;
