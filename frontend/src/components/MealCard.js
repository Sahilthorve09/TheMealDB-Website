import React from 'react';
import { Link } from 'react-router-dom';
import './MealCard.css';

const MealCard = ({ meal }) => {
  if (!meal) return null;

  return (
    <Link to={`/meal/${meal.id}`} className="meal-card">
      <div className="meal-card-image">
        <img src={meal.thumbnail} alt={meal.name} loading="lazy" />
      </div>
      <div className="meal-card-content">
        <h3 className="meal-card-title">{meal.name}</h3>
        {meal.category && (
          <span className="meal-card-category">{meal.category}</span>
        )}
      </div>
    </Link>
  );
};

export default MealCard;

