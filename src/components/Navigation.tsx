import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Package, BarChart3, Repeat2, Settings, Trophy, Users, Star } from 'lucide-react';

export default function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Inicio' },
    { path: '/album', icon: BookOpen, label: 'Mi Álbum' },
    { path: '/stickers', icon: Package, label: 'Sobres' },
    { path: '/stats', icon: BarChart3, label: 'Estadísticas' },
    { path: '/trade', icon: Repeat2, label: 'Intercambios' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-green-600 via-green-500 to-teal-600 shadow-2xl z-50">
      <div className="flex justify-around items-center py-2 px-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex flex-col items-center p-2 rounded-xl transition-all duration-300
                ${isActive
                  ? 'bg-white/30 scale-110 shadow-lg'
                  : 'hover:bg-white/20 hover:scale-105'
                }
              `}
            >
              <Icon
                className={`w-6 h-6 ${isActive ? 'text-white' : 'text-white/80'}`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`
                text-xs mt-1 font-bold
                ${isActive ? 'text-white' : 'text-white/80'}
              `}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Header() {
  return (
    <header className="bg-gradient-to-r from-green-700 via-green-600 to-teal-700 p-4 pt-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white rounded-xl p-2 shadow-lg">
            <Trophy className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">
              PANINI
            </h1>
            <p className="text-xs text-white/80 font-semibold">
              FIFA World Cup 2026
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
          <Star className="w-5 h-5 text-yellow-400" fill="currentColor" />
          <span className="text-white font-bold">Mi Colección</span>
        </div>
      </div>
    </header>
  );
}

export function SettingsMenu() {
  return (
    <div className="relative group">
      <button className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
        <Settings className="w-6 h-6 text-white" />
      </button>
      <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-2xl p-4 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
        <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 text-left">
          <Users className="w-5 h-5 text-blue-600" />
          <span className="text-gray-700 font-medium">Mi Perfil</span>
        </button>
        <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 text-left">
          <Star className="w-5 h-5 text-yellow-500" />
          <span className="text-gray-700 font-medium">Favoritos</span>
        </button>
      </div>
    </div>
  );
}