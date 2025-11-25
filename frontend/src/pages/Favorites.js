import React, { useState, useEffect } from 'react';
import MealGrid from '../components/MealGrid';
import './Favorites.css';

const Favorites = () => {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = () => {
        const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        setFavorites(storedFavorites);
    };

    return (
        <div className="favorites-page">
            <h1>My Favorite Recipes 💖</h1>
            {favorites.length === 0 ? (
                <div className="empty-favorites">
                    <p>You haven't saved any recipes yet.</p>
                    <p>Go explore and find something delicious!</p>
                </div>
            ) : (
                <MealGrid meals={favorites} />
            )}
        </div>
    );
};

export default Favorites;
