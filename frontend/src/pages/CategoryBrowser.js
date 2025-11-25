import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import MealGrid from '../components/MealGrid';
import { mealAPI } from '../services/api';
import './CategoryBrowser.css';

const CategoryBrowser = () => {
  const { category } = useParams();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMealsByCategory();
  }, [category]);

  const loadMealsByCategory = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await mealAPI.getMealsByCategory(category);
      if (response.success) {
        setMeals(response.data || []);
      } else {
        setError('Failed to load meals');
      }
    } catch (err) {
      setError('Error loading meals. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="category-browser">
      <h1>{category} Recipes</h1>
      <MealGrid meals={meals} loading={loading} error={error} />
    </div>
  );
};

export default CategoryBrowser;

