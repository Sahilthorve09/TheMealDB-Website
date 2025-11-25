import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import MealGrid from '../components/MealGrid';
import RandomMealButton from '../components/RandomMealButton';
import CategoryList from '../components/CategoryList';
import { mealAPI } from '../services/api';
import './Home.css';

const Home = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [categoryError, setCategoryError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await mealAPI.getCategories();
      if (response.success) {
        setCategories(response.data || []);
      } else {
        setCategoryError('Failed to load categories');
      }
    } catch (err) {
      console.error('Error loading categories:', err);
      setCategoryError('Error loading categories');
    }
  };

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const response = await mealAPI.searchMeals(query);
      if (response.success) {
        setSearchResults(response.data || []);
      } else {
        setError('Failed to search meals');
        setSearchResults([]);
      }
    } catch (err) {
      setError('Error searching meals. Please try again.');
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRandomMeal = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await mealAPI.getRandomMeal();
      if (response.success && response.data) {
        navigate(`/meal/${response.data.id}`);
      } else {
        setError('Failed to get random meal. Please try again.');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Error fetching random meal.';
      if (errorMsg.includes('Backend server is not running')) {
        setError('Backend server is not running. Please start the backend server (cd backend && mvn spring-boot:run)');
      } else {
        setError(`Error: ${errorMsg}. Please try again.`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <div className="home-hero">
        <h1>Discover Delicious Recipes</h1>
        <p>Search thousands of recipes from around the world</p>
        <SearchBar onSearch={handleSearch} />
        <RandomMealButton onClick={handleRandomMeal} loading={loading} />
      </div>

      {categoryError && (
        <div className="error-message" style={{ maxWidth: '1200px', margin: '0 auto 2rem' }}>
          {categoryError}
        </div>
      )}

      {categories.length > 0 && (
        <section className="categories-section">
          <h2>Browse by Category</h2>
          <CategoryList categories={categories} />
        </section>
      )}

      {searchResults.length > 0 && (
        <section className="search-results-section">
          <h2>Search Results</h2>
          <MealGrid meals={searchResults} loading={loading} error={error} />
        </section>
      )}

      {error && searchResults.length === 0 && !loading && (
        <div className="error-message">{error}</div>
      )}
    </div>
  );
};

export default Home;

