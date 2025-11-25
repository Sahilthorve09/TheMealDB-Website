import React from 'react';
import MealCard from './MealCard';
import './MealGrid.css';

const MealGrid = ({ meals, loading, error }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading delicious recipes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>❌ {error}</p>
      </div>
    );
  }

  if (!meals || meals.length === 0) {
    return (
      <div className="empty-container">
        <p>No meals found. Try a different search!</p>
      </div>
    );
  }

  return (
    <div className="meal-grid">
      {meals.map((meal) => (
        <MealCard key={meal.id} meal={meal} />
      ))}
    </div>
  );
};

export default MealGrid;

