import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mealAPI } from '../services/api';
import './MealDetail.css';

const MealDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    loadMealDetails();
  }, [id]);

  useEffect(() => {
    if (meal) {
      checkIfFavorite();
    }
  }, [meal]);

  const checkIfFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const exists = favorites.some(fav => fav.id === meal.id);
    setIsFavorite(exists);
  };

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (isFavorite) {
      const newFavorites = favorites.filter(fav => fav.id !== meal.id);
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      setIsFavorite(false);
    } else {
      const newFavorite = {
        id: meal.id,
        name: meal.name,
        thumbnail: meal.thumbnail,
        category: meal.category,
        area: meal.area
      };
      favorites.push(newFavorite);
      localStorage.setItem('favorites', JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  const loadMealDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await mealAPI.getMealById(id);
      if (response.success && response.data) {
        setMeal(response.data);
      } else {
        setError('Meal not found');
      }
    } catch (err) {
      setError('Error loading meal details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading recipe details...</p>
      </div>
    );
  }

  if (error || !meal) {
    return (
      <div className="error-container">
        <p>❌ {error || 'Meal not found'}</p>
        <button onClick={() => navigate('/')} className="back-button">
          Go Back Home
        </button>
      </div>
    );
  }

  const videoId = getYouTubeVideoId(meal.youtubeUrl);

  return (
    <div className="meal-detail">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>

      <div className="meal-detail-header">
        <div className="meal-detail-image">
          <img src={meal.thumbnail} alt={meal.name} />
        </div>
        <div className="meal-detail-info">
          <div className="title-row">
            <h1>{meal.name}</h1>
            <button
              className={`favorite-btn ${isFavorite ? 'active' : ''}`}
              onClick={toggleFavorite}
              title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
            >
              {isFavorite ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="heart-icon filled">
                  <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="heart-icon outline">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              )}
            </button>
          </div>

          {meal.category && (
            <div className="meal-meta">
              <span className="meta-badge">📂 {meal.category}</span>
              {meal.area && <span className="meta-badge">🌍 {meal.area}</span>}
            </div>
          )}

          {meal.tags && (
            <div className="meal-tags">
              {meal.tags.split(',').map((tag, index) => (
                <span key={index} className="tag">
                  {tag.trim()}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="meal-detail-content">
        <div className="ingredients-section">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {meal.ingredients &&
              meal.ingredients.map((item, index) => (
                <li key={index} className="ingredient-item">
                  <span className="ingredient-name">
                    {item.ingredient}
                  </span>
                  {item.measure && item.measure.trim() && (
                    <span className="ingredient-measure">
                      - {item.measure}
                    </span>
                  )}
                </li>
              ))}
          </ul>
        </div>

        <div className="instructions-section">
          <h2>Instructions</h2>
          <div className="instructions-text">
            {meal.instructions &&
              meal.instructions.split('\n').map((step, index) => {
                const trimmedStep = step.trim();
                if (!trimmedStep) return null;
                return (
                  <p key={index} className="instruction-step">
                    {trimmedStep}
                  </p>
                );
              })}
          </div>
        </div>

        {videoId && (
          <div className="video-section">
            <h2>Watch the Video</h2>
            <div className="video-container">
              <iframe
                width="100%"
                height="500"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={meal.name}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealDetail;
