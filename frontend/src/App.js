import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import MealDetail from './pages/MealDetail';
import CategoryBrowser from './pages/CategoryBrowser';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/meal/:id" element={<MealDetail />} />
            <Route path="/category/:category" element={<CategoryBrowser />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

