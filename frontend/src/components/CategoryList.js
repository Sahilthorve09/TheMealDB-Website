import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryList.css';

const CategoryList = ({ categories }) => {
  if (!categories || categories.length === 0) return null;

  return (
    <div className="category-list">
      {categories.map((category) => (
        <Link
          key={category.strCategory}
          to={`/category/${category.strCategory}`}
          className="category-card"
        >
          {category.strCategoryThumb && (
            <img
              src={category.strCategoryThumb}
              alt={category.strCategory}
              className="category-image"
            />
          )}
          <h3 className="category-name">{category.strCategory}</h3>
        </Link>
      ))}
    </div>
  );
};

export default CategoryList;

