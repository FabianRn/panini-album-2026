import React, { useState } from 'react';
import { useAlbum } from '../context/AlbumContext';
import { Repeat2, Plus, Minus, X, Search, Check, Users } from 'lucide-react';
import StickerCard from '../components/StickerCard';

export default function TradePage() {
  const { stickers, state, getRepeatedStickers, getMissingStickers, addTradeOffer, removeTradeOffer } = useAlbum();
  const [selectedOfferStickers, setSelectedOfferStickers] = useState<string[]>([]);
  const [selectedRequestStickers, setSelectedRequestStickers] = useState<string[]>([]);
  const [tradeMode, setTradeMode] = useState<'offering' | 'seeking'>('offering');

  const repeatedStickers = getRepeatedStickers();
  const missingStickers = getMissingStickers();
  const targetMissingCount = stickers.filter(s =>
    s.type !== 'extra' && s.type !== 'cocacola' &&
    (state.stickers[s.id] === 'missing' || !state.stickers[s.id])
  ).length;

  const toggleOfferSticker = (stickerId: string) => {
    setSelectedOfferStickers(prev =>
      prev.includes(stickerId) ? prev.filter(id => id !== stickerId) : [...prev, stickerId]
    );
  };

  const toggleRequestSticker = (stickerId: string) => {
    setSelectedRequestStickers(prev =>
      prev.includes(stickerId) ? prev.filter(id => id !== stickerId) : [...prev, stickerId]
    );
  };

  const createTradeOffer = () => {
    if (selectedOfferStickers.length === 0 && selectedRequestStickers.length === 0) return;

    addTradeOffer({
      offerStickers: selectedOfferStickers,
      requestStickers: selectedRequestStickers,
      type: tradeMode
    });

    // Reset selection
    setSelectedOfferStickers([]);
    setSelectedRequestStickers([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-green-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 via-green-600 to-emerald-600 p-6">
        <div className="text-center mb-6">
          <Repeat2 className="w-12 h-12 text-white mx-auto mb-2" />
          <h1 className="text-3xl font-black text-white mb-2">INTERCAMBIOS</h1>
          <p className="text-white/80">Gestiona tus stickers para intercambio</p>
        </div>

        {/* Quick Stats */}
        <div className="flex justify-around">
          <div className="text-center">
            <div className="text-3xl font-black text-white">{repeatedStickers.length}</div>
            <div className="text-xs text-white/70">Para Intercambiar</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-white">{targetMissingCount}</div>
            <div className="text-xs text-white/70">Necesito</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-white">{state.tradeOffers.length}</div>
            <div className="text-xs text-white/70">Ofertas</div>
          </div>
        </div>
      </div>

      {/* Mode Selector */}
      <div className="p-4 flex gap-2">
        <button
          onClick={() => setTradeMode('offering')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all
            ${tradeMode === 'offering' ? 'bg-green-500 text-white' : 'bg-white text-gray-600'}`}
        >
          Ofrezco
        </button>
        <button
          onClick={() => setTradeMode('seeking')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all
            ${tradeMode === 'seeking' ? 'bg-blue-500 text-white' : 'bg-white text-gray-600'}`}
        >
          Busco
        </button>
      </div>

      {/* Trade Creation */}
      <div className="p-4 space-y-6">
        {/* Offer Section */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-700">Stickers que Ofrezco</h3>
            <span className="text-sm text-gray-500">{selectedOfferStickers.length} seleccionados</span>
          </div>
          {selectedOfferStickers.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-4">Selecciona de tus repetidos</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {selectedOfferStickers.map(id => {
                const sticker = stickers.find(s => s.id === id);
                if (!sticker) return null;
                return (
                  <div key={id} className="relative">
                    <StickerCard sticker={sticker} size="small" showDetails />
                    <button
                      onClick={() => toggleOfferSticker(id)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Request Section */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-700">Stickers que Busco</h3>
            <span className="text-sm text-gray-500">{selectedRequestStickers.length} seleccionados</span>
          </div>
          {selectedRequestStickers.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-4">Selecciona los que necesitas</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {selectedRequestStickers.map(id => {
                const sticker = stickers.find(s => s.id === id);
                if (!sticker) return null;
                return (
                  <div key={id} className="relative">
                    <StickerCard sticker={sticker} size="small" showDetails />
                    <button
                      onClick={() => toggleRequestSticker(id)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Create Offer Button */}
        <button
          onClick={createTradeOffer}
          disabled={selectedOfferStickers.length === 0 && selectedRequestStickers.length === 0}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all
            ${selectedOfferStickers.length > 0 || selectedRequestStickers.length > 0
              ? 'bg-gradient-to-r from-green-500 to-teal-500 hover:scale-[1.02]'
              : 'bg-gray-300 cursor-not-allowed'
            }`}
        >
          Crear Oferta de Intercambio
        </button>

        {/* Sticker Selection */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Seleccionar Stickers</h3>

          {/* Tabs */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setTradeMode('offering')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                ${tradeMode === 'offering' ? 'bg-green-500 text-white' : 'bg-gray-100'}`}
            >
              Repetidos ({repeatedStickers.length})
            </button>
            <button
              onClick={() => setTradeMode('seeking')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                ${tradeMode === 'seeking' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}
            >
              Faltantes ({targetMissingCount})
            </button>
          </div>

          {/* Sticker Grid */}
          <div className="grid grid-cols-4 gap-2 max-h-80 overflow-y-auto">
            {(tradeMode === 'offering' ? repeatedStickers : missingStickers).map(sticker => {
              const isSelected = tradeMode === 'offering'
                ? selectedOfferStickers.includes(sticker.id)
                : selectedRequestStickers.includes(sticker.id);

              return (
                <div
                  key={sticker.id}
                  onClick={() => tradeMode === 'offering' ? toggleOfferSticker(sticker.id) : toggleRequestSticker(sticker.id)}
                  className={`relative cursor-pointer transform transition-all hover:scale-105
                    ${isSelected ? 'ring-4 ring-green-500' : ''}`}
                >
                  <StickerCard sticker={sticker} size="small" showDetails />
                  {isSelected && (
                    <div className="absolute top-1 right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* My Offers */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-700 mb-4">Mis Ofertas</h3>
        {state.tradeOffers.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No hay ofertas activas</p>
            <p className="text-sm text-gray-400">Crea una oferta arriba</p>
          </div>
        ) : (
          <div className="space-y-3">
            {state.tradeOffers.map(offer => (
              <div key={offer.id} className="bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold
                    ${offer.type === 'offering' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                    {offer.type === 'offering' ? 'Ofrezco' : 'Busco'}
                  </span>
                  <button
                    onClick={() => removeTradeOffer(offer.id)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="grid grid-cols-5 gap-1">
                  {[...offer.offerStickers, ...offer.requestStickers].map((stickerId, index) => {
                    const sticker = stickers.find(s => s.id === stickerId);
                    if (!sticker) return null;
                    const isOffer = index < offer.offerStickers.length;
                    return (
                      <div key={stickerId} className={`${isOffer ? 'opacity-100' : 'opacity-60'}`}>
                        <StickerCard sticker={sticker} size="small" showDetails={false} />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}