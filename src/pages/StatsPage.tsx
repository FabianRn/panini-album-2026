import React, { useState } from 'react';
import { useAlbum } from '../context/AlbumContext';
import { BarChart3, PieChart, TrendingUp, Award, Target, Star, Trophy, Shield, Zap } from 'lucide-react';

export default function StatsPage() {
  const { stickers, state, getStats, getMissingStickers, getRepeatedStickers } = useAlbum();
  const stats = getStats();
  const missingStickers = getMissingStickers();
  const repeatedStickers = getRepeatedStickers();

  const [activeTab, setActiveTab] = useState<'overview' | 'missing' | 'repeated'>('overview');

  const targetAlbumStickers = stickers.filter(s => s.type !== 'extra' && s.type !== 'cocacola');
  const targetAlbumTotal = targetAlbumStickers.length;
  const targetAlbumOwned = targetAlbumStickers.filter(s => state.stickers[s.id] === 'owned' || state.stickers[s.id] === 'repeated').length;
  const targetAlbumMissing = targetAlbumTotal - targetAlbumOwned;
  const targetAlbumPct = targetAlbumTotal > 0 ? Math.round(targetAlbumOwned / targetAlbumTotal * 100) : 0;

  const playerStickers = stickers.filter(s => s.type === 'player');
  const introStickers = stickers.filter(s => s.type === 'intro');
  const cocacolaStickers = stickers.filter(s => s.type === 'cocacola');
  const extraStickers = stickers.filter(s => s.type === 'extra');
  const paisesHoloStickers = stickers.filter(s => s.type === 'shield' || s.type === 'group');

  const getCategoryStats = (categoryStickers: typeof stickers) => {
    const owned = categoryStickers.filter(s => state.stickers[s.id] === 'owned' || state.stickers[s.id] === 'repeated').length;
    const total = categoryStickers.length;
    const percentage = Math.round((owned / total) * 100);
    return { owned, total, percentage };
  };

  const playerStats = getCategoryStats(playerStickers);
  const introStats = getCategoryStats(introStickers);
  const cocacolaStats = getCategoryStats(cocacolaStickers);
  const extraStats = getCategoryStats(extraStickers);
  const paisesHoloStats = getCategoryStats(paisesHoloStickers);

  const categoryBreakdown = [
    { name: 'Jugadores', icon: Star, ...playerStats, color: 'from-blue-500 to-blue-600' },
    { name: 'FWC-Holográficos', icon: Award, ...introStats, color: 'from-cyan-500 to-purple-500' },
    { name: 'Coca-Cola', icon: Trophy, ...cocacolaStats, color: 'from-red-500 to-red-600' },
    { name: 'Extra Stickers', icon: Star, ...extraStats, color: 'from-yellow-500 to-amber-600' },
    { name: 'Países-Holográficos', icon: Shield, ...paisesHoloStats, color: 'from-purple-500 to-pink-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 p-6">
        <div className="text-center mb-6">
          <BarChart3 className="w-12 h-12 text-white mx-auto mb-2" />
          <h1 className="text-3xl font-black text-white mb-2">ESTADÍSTICAS</h1>
          <p className="text-white/80">Sigue tu progreso de colección</p>
        </div>

        {/* Main Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-2xl">
          <div className="grid grid-cols-4 gap-2">
            <div className="text-center">
              <div className="text-2xl font-black text-green-600">{targetAlbumOwned}</div>
              <div className="text-xs text-gray-500">Obtenidos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-red-600">{targetAlbumMissing}</div>
              <div className="text-xs text-gray-500">Faltan</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-yellow-600">{stats.repeated}</div>
              <div className="text-xs text-gray-500">Repetidos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-purple-600">{targetAlbumPct}%</div>
              <div className="text-xs text-gray-500">Completo</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="p-4 flex gap-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all
            ${activeTab === 'overview' ? 'bg-purple-500 text-white' : 'bg-white text-gray-600'}`}
        >
          Resumen
        </button>
        <button
          onClick={() => setActiveTab('missing')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all
            ${activeTab === 'missing' ? 'bg-red-500 text-white' : 'bg-white text-gray-600'}`}
        >
          Faltan ({targetAlbumMissing})
        </button>
        <button
          onClick={() => setActiveTab('repeated')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all
            ${activeTab === 'repeated' ? 'bg-yellow-500 text-white' : 'bg-white text-gray-600'}`}
        >
          Repetidos ({repeatedStickers.length})
        </button>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="p-4 space-y-6">
          {/* Circular Progress */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Progreso General</h3>
            <div className="flex items-center justify-center">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="12"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    strokeDasharray={`${(stats.percentage / 100) * 553} 553`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#14b8a6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-black text-gray-800">{stats.percentage}%</span>
                  <span className="text-sm text-gray-500">Completado</span>
                </div>
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Por Categoría</h3>
            <div className="space-y-4">
              {categoryBreakdown.map(cat => (
                <div key={cat.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center`}>
                        <cat.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-semibold text-gray-700">{cat.name}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-600">{cat.owned}/{cat.total}</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${cat.color} rounded-full transition-all duration-500`}
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Logros Desbloqueados</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: 'Primer Paso', desc: 'Obtén tu primer sticker', condition: stats.owned >= 1, icon: Zap, color: 'text-green-500' },
                { name: 'Coleccionista', desc: 'Obtén 50 stickers', condition: stats.owned >= 50, icon: Star, color: 'text-blue-500' },
                { name: 'Avanzado', desc: 'Completa 50%', condition: stats.percentage >= 50, icon: Target, color: 'text-purple-500' },
                { name: 'Experto', desc: 'Completa 75%', condition: stats.percentage >= 75, icon: Award, color: 'text-yellow-500' },
                { name: 'Maestro', desc: 'Completa 90%', condition: stats.percentage >= 90, icon: Trophy, color: 'text-orange-500' },
                { name: 'Completo', desc: 'Completa 100%', condition: stats.percentage >= 100, icon: Star, color: 'text-pink-500' }
              ].map((achievement, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl text-center transition-all ${
                    achievement.condition ? 'bg-gradient-to-br from-yellow-100 to-yellow-200' : 'bg-gray-100 opacity-50'
                  }`}
                >
                  <achievement.icon className={`w-8 h-8 mx-auto mb-2 ${achievement.color}`} fill={achievement.condition ? 'currentColor' : 'none'} />
                  <p className={`text-sm font-bold ${achievement.condition ? 'text-gray-800' : 'text-gray-500'}`}>{achievement.name}</p>
                  {achievement.condition && <span className="text-xs text-green-600">✓</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'missing' && (
        <div className="p-4">
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-red-500" />
              Stickers que Faltan
            </h3>
            {missingStickers.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">🎉</div>
                <p className="text-gray-600 font-bold">¡Tienes todos los stickers!</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {missingStickers.slice(0, 50).map(sticker => (
                  <div key={sticker.id} className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-red-400 to-red-500 rounded-lg flex items-center justify-center text-white font-bold">
                        {sticker.number}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{sticker.name}</p>
                        <p className="text-xs text-gray-500">{sticker.type} • {sticker.rarity}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {missingStickers.length > 50 && (
                  <p className="text-center text-gray-500 py-2">... y {missingStickers.length - 50} más</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'repeated' && (
        <div className="p-4">
          <div className="bg-white rounded-2xl shadow-lg p-4">
            <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Stickers Repetidos
            </h3>
            {repeatedStickers.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">📦</div>
                <p className="text-gray-600 font-bold">No tienes stickers repetidos aún</p>
                <p className="text-sm text-gray-500">¡Sigue abriendo sobres!</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {repeatedStickers.map(sticker => (
                  <div key={sticker.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center text-white font-bold">
                        {sticker.number}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{sticker.name}</p>
                        <p className="text-xs text-gray-500">{sticker.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-yellow-400 text-white text-xs font-bold px-2 py-1 rounded-full">×2</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}