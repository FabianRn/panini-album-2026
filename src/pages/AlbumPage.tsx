import React, { useState, useEffect } from 'react';
import { useAlbum } from '../context/AlbumContext';
import { teamsData, introStickers, cocaColaStickers, getFlagUrl } from '../data/teamsData';
import { ChevronLeft, Shield, Users, Trophy, Star, Sparkles, Check, Plus, Minus, X } from 'lucide-react';
import { Sticker, Team, GROUP_COLORS } from '../types';

type ViewMode = 'teams' | 'team-detail' | 'intro' | 'cocacola' | 'extra';

export default function AlbumPage() {
  const { state, stickers, toggleSticker, getTeamProgress, getStats, incrementDuplicate, decrementDuplicate } = useAlbum();
  const [viewMode, setViewMode] = useState<ViewMode>('teams');
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const [extraVariantTab, setExtraVariantTab] = useState<'normal' | 'bronze' | 'silver' | 'gold'>('normal');
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);
  const [selectedDuplicateSticker, setSelectedDuplicateSticker] = useState<Sticker | null>(null);

  const groups = ['all', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
  const stats = getStats();
  const targetStickersList = stickers.filter(s => s.type !== 'extra' && s.type !== 'cocacola');
  const targetAlbumTotal = targetStickersList.length;
  const targetAlbumOwned = targetStickersList.filter(s => state.stickers[s.id] === 'owned' || state.stickers[s.id] === 'repeated').length;
  const targetAlbumMissing = targetAlbumTotal - targetAlbumOwned;
  const targetAlbumPct = targetAlbumTotal > 0 ? Math.round(targetAlbumOwned / targetAlbumTotal * 100) : 0;

  const filteredTeams = selectedGroup === 'all'
    ? teamsData
    : teamsData.filter(t => t.group === selectedGroup);

  const openTeamDetail = (team: Team) => {
    setSelectedTeam(team);
    setViewMode('team-detail');
  };

  const goBack = () => {
    setViewMode('teams');
    setSelectedTeam(null);
  };

  const openDuplicateModal = (sticker: Sticker, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedDuplicateSticker(sticker);
    setShowDuplicateModal(true);
  };

  const handleIncrement = () => {
    if (selectedDuplicateSticker) {
      incrementDuplicate(selectedDuplicateSticker.id);
      setSelectedDuplicateSticker({ ...selectedDuplicateSticker });
    }
  };

  const handleDecrement = () => {
    if (selectedDuplicateSticker) {
      decrementDuplicate(selectedDuplicateSticker.id);
      setSelectedDuplicateSticker({ ...selectedDuplicateSticker });
    }
  };

  const handleRemoveDuplicates = () => {
    if (selectedDuplicateSticker) {
      toggleSticker(selectedDuplicateSticker.id);
      setShowDuplicateModal(false);
      setSelectedDuplicateSticker(null);
    }
  };

  const renderDuplicateModal = () => {
    if (!selectedDuplicateSticker) return null;
    const sticker = selectedDuplicateSticker;
    const status = state.stickers[sticker.id] || 'missing';
    const count = state.duplicateCount?.[sticker.id] || 0;

    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={() => setShowDuplicateModal(false)}>
        <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-gray-800">Gestionar Sticker</h3>
            <button onClick={() => setShowDuplicateModal(false)} className="p-1 rounded-full hover:bg-gray-100">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
          <div className="text-center mb-4">
            <span className="text-3xl">{sticker.type === 'shield' ? '🛡️' : sticker.type === 'group' ? '👥' : '⚽'}</span>
            <p className="font-bold text-gray-800 mt-1">{sticker.name}</p>
            <p className="text-sm text-gray-500">#{sticker.number}</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 mb-4">
            <p className="text-center text-gray-600 mb-2">Estado actual</p>
            <p className="text-center font-bold text-lg">
              {status === 'missing' ? 'Faltante' : status === 'owned' ? 'Pegado' : 'Repetido'}
            </p>
          </div>
          {status !== 'missing' && (
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <p className="text-center text-gray-600 mb-2">Copias extra</p>
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={handleDecrement}
                  disabled={count === 0}
                  className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center disabled:opacity-30"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-2xl font-black text-gray-800 w-8 text-center">{count}</span>
                <button
                  onClick={handleIncrement}
                  className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
          <div className="flex gap-2">
            {status !== 'missing' && (
              <button
                onClick={handleRemoveDuplicates}
                className="flex-1 py-3 rounded-xl bg-red-500 text-white font-bold hover:bg-red-600 transition-all"
              >
                Desmarcar
              </button>
            )}
            <button
              onClick={() => { toggleSticker(sticker.id); setShowDuplicateModal(false); setSelectedDuplicateSticker(null); }}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                status === 'missing'
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {status === 'missing' ? 'Marcar como pegado' : status === 'owned' ? 'Marcar repetido' : 'Marcar faltante'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderTeamGrid = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 pb-24">
      <div className="bg-gradient-to-r from-green-600 via-green-500 to-teal-600 p-4">
        <div className="bg-white rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 font-semibold">Progreso del Álbum</span>
            <span className="text-2xl font-black text-green-600">{targetAlbumPct}%</span>
          </div>
          <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-teal-500 rounded-full transition-all duration-500"
              style={{ width: `${targetAlbumPct}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className="text-green-600 font-bold">{targetAlbumOwned} pegados</span>
            <span className="text-gray-400">{targetAlbumMissing} faltantes</span>
          </div>
          <div className="flex justify-between mt-1 text-sm">
            <span className="text-yellow-600 font-bold">{stats.completedTeams}/{stats.totalTeams} selecciones completas</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {groups.map(group => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={`px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-all shadow-md
                ${selectedGroup === group
                  ? group === 'all' ? 'bg-green-500 text-white' : `${GROUP_COLORS[group]?.bg || 'bg-blue-500'} text-white`
                  : 'bg-white text-gray-600 border-2 border-gray-200'
                }`}
            >
              {group === 'all' ? 'Todos' : `Grupo ${group}`}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 flex gap-2">
        <button
          onClick={() => setViewMode('intro')}
          className="flex-1 py-3 px-4 rounded-xl font-bold bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white shadow-lg flex items-center justify-center gap-2"
        >
          <Star className="w-5 h-5" />
          Intro ({introStickers.length})
        </button>
        <button
          onClick={() => setViewMode('cocacola')}
          className="flex-1 py-3 px-4 rounded-xl font-bold bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg flex items-center justify-center gap-2"
        >
          <Trophy className="w-5 h-5" />
          Coca-Cola ({cocaColaStickers.length})
        </button>
        <button
          onClick={() => setViewMode('extra')}
          className="flex-1 py-3 px-4 rounded-xl font-bold bg-gradient-to-r from-yellow-500 to-amber-600 text-white shadow-lg flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Extra ({stickers.filter(s => s.type === 'extra').length})
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-700 mb-4">
          {selectedGroup === 'all' ? '48 Selecciones' : `Grupo ${selectedGroup}`}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {filteredTeams.map(team => {
            const progress = getTeamProgress(team.code);
            const groupColor = GROUP_COLORS[team.group];
            const isComplete = progress.owned === team.stickers.length;

            return (
              <button
                key={team.code}
                onClick={() => openTeamDetail(team)}
                className={`
                  bg-white rounded-2xl p-4 shadow-lg transform transition-all hover:scale-[1.02] hover:shadow-xl
                  ${isComplete ? 'ring-4 ring-green-500' : ''}
                `}
              >
                <div className="flex items-center gap-3 mb-3">
                  <img className="w-10 h-7 rounded shadow" src={getFlagUrl(team.code)} alt={team.name} />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-800 truncate">{team.name}</h4>
                    {groupColor && (
                      <span className={`text-xs font-semibold ${groupColor.bg.replace('bg-', 'text-').replace('-500', '-600')}`}>
                        Grupo {team.group}
                      </span>
                    )}
                  </div>
                  {groupColor && (
                    <div className={`w-3 h-3 rounded-full ${groupColor.bg}`} />
                  )}
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isComplete ? 'bg-green-500' : groupColor?.bg || 'bg-blue-500'
                    }`}
                    style={{ width: `${(progress.owned / progress.total) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs">
                  <span className={isComplete ? 'text-green-600 font-bold' : 'text-gray-500'}>
                    {progress.owned}/{progress.total}
                  </span>
                  {isComplete && <span className="text-green-600 font-bold">¡Completo!</span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderTeamDetail = () => {
    if (!selectedTeam) return null;
    const groupColor = GROUP_COLORS[selectedTeam.group];
    const headerGrad = groupColor?.gradient || 'from-green-600 to-teal-600';

    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 pb-24">
        <div className={`bg-gradient-to-r ${headerGrad} p-4`}>
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={goBack}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <div className="flex items-center gap-3">
              <img className="w-12 h-9 rounded shadow" src={getFlagUrl(selectedTeam.code)} alt={selectedTeam.name} />
              <div>
                <h2 className="text-xl font-black text-white">{selectedTeam.name}</h2>
                <span className="text-white/70 text-sm">Grupo {selectedTeam.group}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/20 rounded-xl p-3">
            <div className="flex items-center justify-between text-white">
              <span>{getTeamProgress(selectedTeam.code).owned}/{selectedTeam.stickers.length} stickers</span>
              <span className="font-bold">
                {Math.round((getTeamProgress(selectedTeam.code).owned / selectedTeam.stickers.length) * 100)}%
              </span>
            </div>
            <div className="h-2 bg-white/30 rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all"
                style={{ width: `${(getTeamProgress(selectedTeam.code).owned / selectedTeam.stickers.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-700 mb-4">
            {selectedTeam.stickers.length} Stickers de {selectedTeam.name}
          </h3>
          <div className="grid grid-cols-4 gap-2">
            {selectedTeam.stickers.map(sticker => {
              const status = state.stickers[sticker.id] || 'missing';

              return (
                <div
                  key={sticker.id}
                  onClick={() => toggleSticker(sticker.id)}
                  className={`
                    rounded-xl p-2 cursor-pointer transform transition-all duration-300 hover:scale-105
                    ${status === 'missing'
                      ? 'grayscale opacity-30 bg-gradient-to-br from-gray-400 to-gray-500 border-2 border-gray-400'
                      : sticker.type === 'shield'
                        ? 'bg-gradient-to-br from-blue-500 to-blue-700 border-2 border-blue-400'
                        : sticker.type === 'group'
                        ? 'bg-gradient-to-br from-purple-500 to-purple-700 border-2 border-purple-400'
                        : 'bg-gradient-to-br from-yellow-400 to-yellow-500 border-2 border-yellow-300'
                    }
                    ${status === 'owned' ? 'ring-2 ring-green-500' : ''}
                    ${status === 'repeated' ? 'ring-4 ring-yellow-400' : ''}
                  `}
                >
                  <div className="text-center">
                    <div className="bg-black/30 rounded px-2 py-0.5 mb-1">
                      <div className="text-sm font-black text-white leading-tight">{selectedTeam.code}</div>
                      <div className="text-[11px] font-bold text-white leading-tight">{sticker.number}</div>
                    </div>
                    <div className="flex justify-center my-1">
                      {sticker.type === 'shield' && <Shield className="w-6 h-6 text-white" />}
                      {sticker.type === 'group' && <Users className="w-6 h-6 text-white" />}
                      {sticker.type === 'player' && <span className="text-xl">⚽</span>}
                    </div>
                    <p className="text-[10px] font-bold text-white truncate">{sticker.name}</p>
                    {sticker.position && (
                      <p className="text-[8px] text-white/80">{sticker.position}</p>
                    )}
                  </div>
                  {status !== 'missing' && (
                    <div
                      onClick={(e) => openDuplicateModal(sticker, e)}
                      className={`
                        absolute -top-1 -right-1 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold cursor-pointer
                        ${status === 'owned' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}
                      `}
                    >
                      {status === 'owned' ? <Check className="w-3 h-3" /> : <span className="text-[10px]">×</span>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderIntroStickers = () => (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-purple-50 to-pink-50 pb-24">
      <div className="bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 p-4">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setViewMode('teams')} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <Star className="w-8 h-8 text-yellow-400" fill="currentColor" />
            <div>
              <h2 className="text-xl font-black text-white">Stickers Introductorios</h2>
              <span className="text-white/70 text-sm">{introStickers.length} stickers holográficos</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-4 gap-2">
          {introStickers.map(sticker => (
            <div
              key={sticker.id}
              onClick={() => toggleSticker(sticker.id)}
              className={`
                rounded-xl p-2 cursor-pointer transform transition-all duration-300 hover:scale-105
                ${state.stickers[sticker.id] === 'owned' || state.stickers[sticker.id] === 'repeated'
                  ? 'bg-gradient-to-br from-cyan-400 via-purple-400 to-pink-400 border-2 border-purple-300'
                  : 'grayscale opacity-30 bg-gradient-to-br from-gray-400 to-gray-500 border-2 border-gray-400'
                }
                ${state.stickers[sticker.id] === 'owned' ? 'ring-2 ring-green-500' : ''}
                ${state.stickers[sticker.id] === 'repeated' ? 'ring-4 ring-yellow-400' : ''}
              `}
            >
              <div className="text-center">
                <div className="bg-black/30 rounded px-2 py-0.5 mb-1">
                  <div className="text-sm font-black text-white leading-tight">FWC</div>
                  <div className="text-[11px] font-bold text-white leading-tight">{sticker.number}</div>
                </div>
                <div className="flex justify-center my-1"><Star className="w-6 h-6 text-white" /></div>
                <p className="text-[10px] font-bold text-white truncate">{sticker.name}</p>
              </div>
              {state.stickers[sticker.id] && (
                <div
                  onClick={(e) => openDuplicateModal(sticker, e)}
                  className={`absolute -bottom-1 -right-1 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold cursor-pointer
                  ${state.stickers[sticker.id] === 'owned' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
                  {state.stickers[sticker.id] === 'owned' ? '✓' : '×'}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCocaColaStickers = () => (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-orange-50 pb-24">
      <div className="bg-gradient-to-r from-red-600 via-red-500 to-orange-600 p-4">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => setViewMode('teams')} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-white" />
            <div>
              <h2 className="text-xl font-black text-white">Stickers Coca-Cola</h2>
              <span className="text-white/70 text-sm">{cocaColaStickers.length} stickers</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-4 gap-2">
          {cocaColaStickers.map(sticker => (
            <div
              key={sticker.id}
              onClick={() => toggleSticker(sticker.id)}
              className={`
                rounded-xl p-2 cursor-pointer transform transition-all duration-300 hover:scale-105
                ${state.stickers[sticker.id] === 'owned' || state.stickers[sticker.id] === 'repeated'
                  ? 'bg-gradient-to-br from-red-500 to-red-600 border-2 border-red-400'
                  : 'grayscale opacity-30 bg-gradient-to-br from-gray-400 to-gray-500 border-2 border-gray-400'
                }
                ${state.stickers[sticker.id] === 'owned' ? 'ring-2 ring-green-500' : ''}
                ${state.stickers[sticker.id] === 'repeated' ? 'ring-4 ring-yellow-400' : ''}
              `}
            >
              <div className="text-center">
                <div className="bg-black/30 rounded px-2 py-0.5 mb-1">
                  <div className="text-sm font-black text-white leading-tight">CC</div>
                  <div className="text-[11px] font-bold text-white leading-tight">{sticker.number}</div>
                </div>
                <div className="flex justify-center my-1"><Trophy className="w-6 h-6 text-white" /></div>
                <p className="text-[10px] font-bold text-white truncate">{sticker.name}</p>
              </div>
              {state.stickers[sticker.id] && (
                <div
                  onClick={(e) => openDuplicateModal(sticker, e)}
                  className={`absolute -bottom-1 -right-1 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold cursor-pointer
                  ${state.stickers[sticker.id] === 'owned' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
                  {state.stickers[sticker.id] === 'owned' ? '✓' : '×'}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const extraVariantColors: Record<string, { bg: string; border: string; label: string }> = {
    normal: { bg: 'from-green-400 to-green-600', border: 'border-green-400', label: 'Normal' },
    bronze: { bg: 'from-amber-700 to-amber-900', border: 'border-amber-600', label: 'Bronce' },
    silver: { bg: 'from-gray-400 to-gray-600', border: 'border-gray-400', label: 'Plata' },
    gold: { bg: 'from-yellow-500 to-amber-700', border: 'border-amber-500', label: 'Oro' }
  };

  const renderExtraStickers = () => {
    const extraAll = stickers.filter(s => s.type === 'extra');
    const variantFiltered = extraAll.filter(s => s.variant === extraVariantTab);

    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-amber-50 pb-24">
        <div className="bg-gradient-to-r from-yellow-600 via-amber-500 to-orange-600 p-4">
          <div className="flex items-center gap-4 mb-4">
            <button onClick={() => setViewMode('teams')} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-yellow-200" />
              <div>
                <h2 className="text-xl font-black text-white">Stickers Extra</h2>
                <span className="text-white/70 text-sm">{extraAll.length} stickers (20 × 4 variantes)</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {(['normal', 'bronze', 'silver', 'gold'] as const).map(v => (
              <button
                key={v}
                onClick={() => setExtraVariantTab(v)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all
                  ${extraVariantTab === v
                    ? 'bg-white text-amber-700 shadow-lg'
                    : 'bg-white/20 text-white'
                  }`}
              >
                {extraVariantColors[v].label}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-700 mb-4">
            {extraVariantColors[extraVariantTab].label} — 20 stickers
          </h3>
          <div className="grid grid-cols-4 gap-3">
            {variantFiltered.map(sticker => {
              const status = state.stickers[sticker.id] || 'missing';
              const vc = extraVariantColors[extraVariantTab];

              return (
                <div
                  key={sticker.id}
                  onClick={() => toggleSticker(sticker.id)}
                  className={`
                    rounded-xl p-3 cursor-pointer transform transition-all duration-300 hover:scale-105 relative
                    ${status === 'missing'
                      ? 'grayscale opacity-30 bg-gradient-to-br from-gray-400 to-gray-500 border-2 border-gray-400'
                      : `bg-gradient-to-br ${vc.bg} border-2 ${vc.border}`
                    }
                    ${status === 'owned' ? 'ring-2 ring-green-500' : ''}
                    ${status === 'repeated' ? 'ring-4 ring-yellow-400' : ''}
                  `}
                >
                  <div className="text-center">
                    <div className="text-sm font-black text-white bg-black/30 rounded px-2 py-0.5 mb-1">{sticker.number}</div>
                    <div className="flex justify-center my-1">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-[10px] font-bold text-white truncate">{sticker.name}</p>
                    <div className="mt-1 bg-black/40 rounded px-1 text-[8px] text-white font-bold">
                      {vc.label}
                    </div>
                  </div>
                  {status !== 'missing' && (
                    <div
                      onClick={(e) => openDuplicateModal(sticker, e)}
                      className={`absolute -top-1 -right-1 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold cursor-pointer
                      ${status === 'owned' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
                      {status === 'owned' ? '✓' : '×'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {viewMode === 'teams' && renderTeamGrid()}
      {viewMode === 'team-detail' && renderTeamDetail()}
      {viewMode === 'intro' && renderIntroStickers()}
      {viewMode === 'cocacola' && renderCocaColaStickers()}
      {viewMode === 'extra' && renderExtraStickers()}
      {showDuplicateModal && renderDuplicateModal()}
    </>
  );
}
