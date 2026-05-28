import React, { useState } from 'react';
import { useAlbum } from '../context/AlbumContext';
import { Package, Star, Target, Users, DollarSign } from 'lucide-react';

const EULER = 0.5772156649;
const USD_RATE = 3700;
const PRICE_STORAGE_KEY = 'panini-sobre-price';
const REAL_SOBRES_KEY = 'panini-real-sobres';
const REGALADOS_KEY = 'panini-regalados';

function harmonic(n: number): number {
  return n > 0 ? Math.log(n) + EULER : 0;
}

const REAL_WORLD_TOTAL = 150;
const BOX_SIZE = 104;

function formatCOP(n: number) {
  return '$' + Math.round(n).toLocaleString('es-CO') + ' COP';
}

function formatUSD(n: number) {
  return '$' + (n / USD_RATE).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function StickersPage() {
  const { state, stickers, getStats } = useAlbum();
  const stats = getStats();
  const [sobrePrice, setSobrePrice] = useState(() => {
    const saved = localStorage.getItem(PRICE_STORAGE_KEY);
    return saved ? parseInt(saved, 10) : 5000;
  });

  const handlePriceChange = (val: number) => {
    const price = Math.max(1000, val);
    setSobrePrice(price);
    localStorage.setItem(PRICE_STORAGE_KEY, String(price));
  };

  const [realSobres, setRealSobres] = useState(() => {
    const saved = localStorage.getItem(REAL_SOBRES_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });

  const handleSobresChange = (val: number) => {
    const n = Math.max(0, Math.floor(val));
    setRealSobres(n);
    localStorage.setItem(REAL_SOBRES_KEY, n > 0 ? String(n) : '');
  };

  const resetRealSobres = () => {
    setRealSobres(0);
    localStorage.removeItem(REAL_SOBRES_KEY);
  };

  const [regalados, setRegalados] = useState(() => {
    const saved = localStorage.getItem(REGALADOS_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });

  const handleRegaladosChange = (val: number) => {
    const n = Math.max(0, Math.floor(val));
    setRegalados(n);
    localStorage.setItem(REGALADOS_KEY, n > 0 ? String(n) : '');
  };

  const resetRegalados = () => {
    setRegalados(0);
    localStorage.removeItem(REGALADOS_KEY);
  };

  const extraCopies = stickers.reduce((sum, s) => {
    if (state.stickers[s.id] === 'repeated') {
      return sum + (state.duplicateCount[s.id] || 1);
    }
    return sum;
  }, 0);
  const totalAdquiridos = stats.owned + extraCopies;
  const stickersDeSobres = totalAdquiridos - regalados;
  const sobresEstimados = Math.ceil(stickersDeSobres / 7);
  const sobresAbiertos = realSobres > 0 ? realSobres : sobresEstimados;

  const targetStickers = stickers.filter(s => s.type !== 'extra');
  const targetIds = targetStickers.filter(s => s.type !== 'cocacola').map(s => s.id);
  const targetTotal = targetIds.length;
  const ownedTarget = targetIds.filter(id => state.stickers[id] === 'owned' || state.stickers[id] === 'repeated').length;
  const remaining = targetTotal - ownedTarget;

  const idealPacks = Math.ceil(targetTotal / 7);
  const Hn = harmonic(targetTotal);
  const packsSolitario = Math.ceil(targetTotal * Hn / 7);
  const packsFaltantes = Math.max(0, REAL_WORLD_TOTAL - sobresAbiertos);
  const cajasRecomendadas = Math.ceil(REAL_WORLD_TOTAL / BOX_SIZE);

  const stickerUnitPrice = sobrePrice / 7;
  const dineroRepetidos = Math.round(extraCopies * stickerUnitPrice);
  const invertido = sobresAbiertos * sobrePrice;
  const faltaInvertir = packsFaltantes * sobrePrice;
  const totalEstimado = REAL_WORLD_TOTAL * sobrePrice;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 pb-24">
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-4">
            <Package className="w-5 h-5 text-yellow-400" />
            <span className="text-white font-bold">Sobres para Completar</span>
          </div>
          <h1 className="text-3xl font-black text-white mb-2">
            MIS SOBRES
          </h1>
          <p className="text-white/80">
            {ownedTarget >= targetTotal
              ? '¡Completaste el álbum!'
              : `Basado en tu progreso. Toca "Sobres Abiertos" para ingresar la cifra real`}
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur rounded-xl p-4 flex justify-around">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <input
                type="number"
                value={realSobres > 0 ? realSobres : sobresEstimados}
                onChange={e => handleSobresChange(parseInt(e.target.value) || 0)}
                min={0}
                className="w-16 text-center text-3xl font-black text-white bg-transparent outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              {realSobres > 0 && (
                <button onClick={resetRealSobres} title="Volver a automático" className="text-white/50 hover:text-white/90 text-xs transition-colors">
                  ↺
                </button>
              )}
            </div>
            <div className="text-xs text-white/70">
              {realSobres > 0 ? 'Sobres Reales' : `Sobres Est. (${sobresEstimados})`}
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-white">{stats.owned}</div>
            <div className="text-xs text-white/70">Stickers Únicos</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <input
                type="number"
                value={regalados}
                onChange={e => handleRegaladosChange(parseInt(e.target.value) || 0)}
                min={0}
                className="w-16 text-center text-3xl font-black text-white bg-transparent outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              {regalados > 0 && (
                <button onClick={resetRegalados} title="Quitar regalados" className="text-white/50 hover:text-white/90 text-xs transition-colors">
                  ↺
                </button>
              )}
            </div>
            <div className="text-xs text-white/70">Sticker Regalados</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-black text-white">{totalAdquiridos}</div>
            <div className="text-xs text-white/70">Total Adquiridos</div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">

        {ownedTarget < targetTotal && (
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 shadow-lg">
            <div className="text-center mb-4">
              <p className="text-white/80 text-sm mb-1">Te faltan aproximadamente</p>
              <div className="text-6xl font-black text-white mb-2">
                ~{packsFaltantes}
              </div>
              <p className="text-white/80 text-sm">sobres por comprar (con intercambio)</p>
            </div>
            <div className="bg-white/20 rounded-xl p-4">
              <div className="flex justify-between text-sm text-white mb-2">
                <span>Progreso</span>
                <span className="font-bold">{ownedTarget}/{targetTotal} ({Math.round(ownedTarget / targetTotal * 100)}%)</span>
              </div>
              <div className="h-4 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500"
                  style={{ width: `${ownedTarget / targetTotal * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-white/70 mt-2">
                <span>Ideal: {idealPacks} sobres</span>
                <span>Ya abriste: {sobresAbiertos} sobres</span>
              </div>
            </div>
          </div>
        )}

        {ownedTarget >= targetTotal && (
          <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 shadow-lg text-center">
            <div className="text-6xl mb-2">🎉</div>
            <h2 className="text-2xl font-black text-white mb-2">¡Álbum Completo!</h2>
            <p className="text-white/80">Abriste aproximadamente {sobresAbiertos} sobres para lograrlo</p>
          </div>
        )}

        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <h2 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-500" />
            Comparativa de Escenarios
          </h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-green-50 rounded-xl p-3 text-center">
              <div className="text-2xl font-black text-green-600">{idealPacks}</div>
              <div className="text-[10px] text-gray-600">Ideal<br/>(sin repetidos)</div>
            </div>
            <div className="bg-purple-50 rounded-xl p-3 text-center ring-2 ring-purple-400">
              <div className="text-2xl font-black text-purple-700">{REAL_WORLD_TOTAL}</div>
              <div className="text-[10px] text-gray-600">Con intercambio<br/>(~{cajasRecomendadas} cajas)</div>
            </div>
            <div className="bg-yellow-50 rounded-xl p-3 text-center">
              <div className="text-2xl font-black text-yellow-600">~{packsSolitario}</div>
              <div className="text-[10px] text-gray-600">Solitario<br/>(sin intercambio)</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <h2 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            Inversión Estimada
          </h2>

          <div className="flex items-center gap-3 mb-4 bg-gray-50 rounded-xl p-3">
            <span className="text-sm font-semibold text-gray-600">Precio sobre:</span>
            <div className="flex items-center bg-white rounded-lg border border-gray-200 overflow-hidden">
              <button
                onClick={() => handlePriceChange(sobrePrice - 500)}
                className="px-3 py-1.5 text-gray-500 hover:bg-gray-100 font-bold transition-colors"
              >
                −
              </button>
              <input
                type="number"
                value={sobrePrice}
                onChange={e => handlePriceChange(parseInt(e.target.value) || 5000)}
                step={500}
                min={1000}
                className="w-20 text-center font-bold text-gray-700 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                onClick={() => handlePriceChange(sobrePrice + 500)}
                className="px-3 py-1.5 text-gray-500 hover:bg-gray-100 font-bold transition-colors"
              >
                +
              </button>
            </div>
            <span className="text-xs text-gray-400">COP</span>
            <span className="text-xs text-gray-400 ml-auto">
              ≈ ${(sobrePrice / USD_RATE).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-gray-700">Invertido</span>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-blue-600">{formatCOP(invertido)}</div>
                <div className="text-xs text-gray-500">{formatUSD(invertido)} USD</div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-xl">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-yellow-600" />
                <span className="font-semibold text-gray-700">Dinero en repetidos</span>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-yellow-600">{formatCOP(dineroRepetidos)}</div>
                <div className="text-xs text-gray-500">{formatUSD(dineroRepetidos)} USD</div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-red-600" />
                <span className="font-semibold text-gray-700">Falta invertir</span>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-red-600">{formatCOP(faltaInvertir)}</div>
                <div className="text-xs text-gray-500">{formatUSD(faltaInvertir)} USD</div>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  <span className="font-semibold text-gray-700">Total estimado</span>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-emerald-600">{formatCOP(totalEstimado)}</div>
                  <div className="text-xs text-gray-500">{formatUSD(totalEstimado)} USD</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-5 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Referencia para coleccionistas</h4>
              <p className="text-white/90 text-sm leading-relaxed">
                Llenar el álbum Panini del Mundial 2026 requiere {targetTotal} pegatinas de selecciones + FWC.
                Sin repetidos bastan <strong>{idealPacks} sobres</strong>, pero en la práctica,
                apoyándote en el <strong>intercambio</strong>, la mayoría completa con unos
                <strong> {REAL_WORLD_TOTAL} sobres</strong> (~{cajasRecomendadas} cajas de {BOX_SIZE} sobres).
                <br/><br/>
                Si coleccionaras sin intercambiar, el <strong>colector de cupones</strong>
                estima ~{packsSolitario} sobres, porque al final casi todo el sobre son repetidos.
                El cálculo excluye pegatinas Extra y Coca-Cola.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
