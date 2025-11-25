# TheMealDB Explorer

A modern, interactive web application to explore recipes from TheMealDB. Built with React (Frontend) and Spring Boot (Backend).

## Features

- **Recipe Search**: Search for meals by name.
- **Category Browser**: Browse meals by categories (Beef, Chicken, Vegan, etc.) with rich visuals.
- **Random Meal**: Discover new recipes with the "Surprise Me!" feature.
- **Detailed Recipes**: View ingredients, instructions, and watch YouTube cooking tutorials.
- **Modern UI**: Glassmorphism design, smooth animations, and responsive layout.

## Tech Stack

- **Frontend**: React, CSS3 (Variables, Flexbox, Grid, Animations).
- **Backend**: Java Spring Boot, WebClient, Caffeine Cache.
- **API**: [TheMealDB API](https://www.themealdb.com/api.php).

## Getting Started

### Prerequisites

- Node.js & npm
- Java 17+ (or use the included Maven Wrapper)

### Running the Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```
   The backend will start on `http://localhost:8080`.

### Running the Frontend

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`.

## Project Structure

- `backend/`: Spring Boot application handling API requests and caching.
- `frontend/`: React application for the user interface.

## Credits

Made with 🖤 by [Sahil Thorve](https://www.linkedin.com/in/sahil-thorve09/)
