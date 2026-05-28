import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AlbumProvider } from './context/AlbumContext';
import Navigation, { Header } from './components/Navigation';
import HomePage from './pages/HomePage';
import AlbumPage from './pages/AlbumPage';
import StickersPage from './pages/StickersPage';
import StatsPage from './pages/StatsPage';
import TradePage from './pages/TradePage';

function App() {
  return (
    <AlbumProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/album" element={<AlbumPage />} />
            <Route path="/stickers" element={<StickersPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/trade" element={<TradePage />} />
          </Routes>
          <Navigation />
        </div>
      </BrowserRouter>
    </AlbumProvider>
  );
}

export default App;