import React from 'react';
import { Link } from 'react-router-dom';
import { useAlbum } from '../context/AlbumContext';
import { Trophy, Target, Repeat2, Package, Star, TrendingUp, Calendar, Zap } from 'lucide-react';

export default function HomePage() {
  const { getStats, stickers, state, resetAlbum } = useAlbum();
  const stats = getStats();

  const lastUpdate = new Date(state.lastUpdated);
  const now = new Date();
  const isToday = lastUpdate.toDateString() === now.toDateString();
  const timeStr = lastUpdate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const dateStr = isToday
    ? `Hoy ${timeStr}`
    : `${lastUpdate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} ${timeStr}`;

  const targetStickers = stickers.filter(s => s.type !== 'extra' && s.type !== 'cocacola');
  const targetTotal = targetStickers.length;
  const targetOwned = targetStickers.filter(s => state.stickers[s.id] === 'owned' || state.stickers[s.id] === 'repeated').length;
  const targetMissing = targetTotal - targetOwned;
  const targetPercentage = targetTotal > 0 ? Math.round(targetOwned / targetTotal * 100) : 0;

  const quickActions = [
    { icon: Package, label: 'Abrir Sobre', color: 'from-blue-500 to-blue-600', path: '/stickers' },
    { icon: Target, label: 'Buscar Falta', color: 'from-red-500 to-red-600', path: '/album' },
    { icon: Repeat2, label: 'Intercambiar', color: 'from-green-500 to-green-600', path: '/trade' },
    { icon: TrendingUp, label: 'Estadísticas', color: 'from-purple-500 to-purple-600', path: '/stats' }
  ];

  const achievements = [
    { name: 'Primer Sticker', icon: Star, unlocked: stats.owned >= 1, color: 'text-yellow-500' },
    { name: 'Coleccionista', icon: Trophy, unlocked: stats.owned >= 50, color: 'text-green-500' },
    { name: 'Casi Completo', icon: Target, unlocked: targetPercentage >= 90, color: 'text-red-500' },
    { name: 'Maestro', icon: Zap, unlocked: targetPercentage >= 100, color: 'text-purple-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 via-green-50 to-blue-50 pb-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 via-green-500 to-teal-600 p-6 rounded-b-3xl">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-4">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="text-white font-bold">Copa Mundial FIFA 2026</span>
          </div>
          <h1 className="text-4xl font-black text-white mb-2">
            PANINI ALBUM
          </h1>
          <p className="text-white/80">Gestiona tu colección de stickers</p>
        </div>

        {/* Main Stats Card */}
        <div className="bg-white rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-700">Tu Progreso</h2>
            <span className="text-sm text-gray-500">Actualizado {dateStr}</span>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <div className="text-3xl font-black text-green-600">{stats.owned}</div>
              <div className="text-xs text-gray-600 font-medium">Pegados</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl">
              <div className="text-3xl font-black text-red-600">{targetMissing}</div>
              <div className="text-xs text-gray-600 font-medium">Faltan</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-xl">
              <div className="text-3xl font-black text-yellow-600">{targetPercentage}%</div>
              <div className="text-xs text-gray-600 font-medium">Completo</div>
            </div>
          </div>

          {/* Progress Bar to 980 */}
          <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-400 to-teal-500 rounded-full
                         transition-all duration-1000"
              style={{ width: `${targetPercentage}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-gray-700">
                {targetOwned} / {targetTotal} stickers
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-700 mb-3">Acciones Rápidas</h3>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map((action, index) => (
            <Link
              key={index}
              to={action.path}
              className={`
                bg-gradient-to-br ${action.color}
                rounded-2xl p-5 shadow-lg
                flex flex-col items-center gap-3
                transform transition-all duration-300 hover:scale-105 hover:shadow-xl
              `}
            >
              <action.icon className="w-10 h-10 text-white" />
              <span className="text-white font-bold text-lg">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-700 mb-3">Resumen</h3>
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">✓</span>
                </div>
                <span className="font-semibold text-gray-700">Stickers Obtenidos</span>
              </div>
              <span className="text-2xl font-black text-green-600">{stats.owned}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">×</span>
                </div>
                <span className="font-semibold text-gray-700">Stickers Faltantes</span>
              </div>
              <span className="text-2xl font-black text-red-600">{targetMissing}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">×2</span>
                </div>
                <span className="font-semibold text-gray-700">Stickers Repetidos</span>
              </div>
              <span className="text-2xl font-black text-yellow-600">
                {stickers.filter(s => state.stickers[s.id] === 'repeated').length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Preview */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-700 mb-3">Logros</h3>
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="grid grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`
                  p-4 rounded-xl text-center transition-all
                  ${achievement.unlocked ? 'bg-gradient-to-br from-yellow-100 to-yellow-200' : 'bg-gray-100 opacity-50'}
                `}
              >
                <achievement.icon
                  className={`w-12 h-12 mx-auto mb-2 ${achievement.color}`}
                  fill={achievement.unlocked ? 'currentColor' : 'none'}
                />
                <span className={`text-sm font-bold ${achievement.unlocked ? 'text-gray-800' : 'text-gray-500'}`}>
                  {achievement.name}
                </span>
                {achievement.unlocked && (
                  <span className="block text-xs text-green-600 mt-1">¡Desbloqueado!</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="p-4">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-5 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Consejo del Día</h4>
              <p className="text-white/90 text-sm">
                ¡Compra sobres en paquetes de 5! Estadísticamente tienes más posibilidades de encontrar stickers raros.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}