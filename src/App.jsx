import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import TopPlaces from './components/TopPlaces';
import PlacesPage from './pages/PlacesPage';
import RoutesPage from './pages/RoutesPage';
import StaysPage from './pages/StaysPage';
import TripPlanPage from './pages/TripPlanPage';
import FoodPage from './pages/FoodPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState([]);

  // Check system preference
  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  // Apply dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleFavorite = (placeId) => {
    setFavorites(prev =>
      prev.includes(placeId)
        ? prev.filter(id => id !== placeId)
        : [...prev, placeId]
    );
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300 flex flex-col">
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className="flex-1 pt-20">
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <TopPlaces favorites={favorites} toggleFavorite={toggleFavorite} />
              </>
            } />
            <Route path="/places" element={<PlacesPage />} />
            <Route path="/routes" element={<RoutesPage />} />
            <Route path="/stays" element={<StaysPage />} />
            <Route path="/trip-plan" element={<TripPlanPage />} />
            <Route path="/food" element={<FoodPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

