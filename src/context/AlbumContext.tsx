import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Sticker, AlbumState, TradeOffer, PurchaseRecord, StickerStatus } from '../types';
import { generateAllStickers, teamsData } from '../data/teamsData';

type AlbumAction =
  | { type: 'TOGGLE_STICKER'; stickerId: string }
  | { type: 'SET_STICKER_STATUS'; stickerId: string; status: StickerStatus }
  | { type: 'INCREMENT_DUPLICATE'; stickerId: string }
  | { type: 'DECREMENT_DUPLICATE'; stickerId: string }
  | { type: 'UPDATE_NOTE'; stickerId: string; note: string }
  | { type: 'ADD_TRADE_OFFER'; offer: TradeOffer }
  | { type: 'REMOVE_TRADE_OFFER'; id: string }
  | { type: 'ADD_PURCHASE'; record: PurchaseRecord }
  | { type: 'RESET_ALBUM' }
  | { type: 'LOAD_STATE'; state: AlbumState };

const initialState: AlbumState = {
  stickers: {},
  notes: {},
  tradeOffers: [],
  purchaseHistory: [],
  duplicateCount: {},
  lastUpdated: new Date().toISOString()
};

function albumReducer(state: AlbumState, action: AlbumAction): AlbumState {
  switch (action.type) {
    case 'TOGGLE_STICKER': {
      const currentStatus = state.stickers[action.stickerId] || 'missing';
      const newStatus = currentStatus === 'missing' ? 'owned' :
                       currentStatus === 'owned' ? 'repeated' :
                       'missing';
      const newDuplicateCount = { ...state.duplicateCount };
      if (newStatus === 'missing') {
        delete newDuplicateCount[action.stickerId];
      }
      return {
        ...state,
        stickers: { ...state.stickers, [action.stickerId]: newStatus },
        duplicateCount: newDuplicateCount,
        lastUpdated: new Date().toISOString()
      };
    }

    case 'SET_STICKER_STATUS':
      return {
        ...state,
        stickers: { ...state.stickers, [action.stickerId]: action.status },
        lastUpdated: new Date().toISOString()
      };

    case 'INCREMENT_DUPLICATE': {
      const currentCount = state.duplicateCount[action.stickerId] || 1;
      return {
        ...state,
        stickers: { ...state.stickers, [action.stickerId]: 'repeated' },
        duplicateCount: { ...state.duplicateCount, [action.stickerId]: currentCount + 1 },
        lastUpdated: new Date().toISOString()
      };
    }

    case 'DECREMENT_DUPLICATE': {
      const currentCount = state.duplicateCount[action.stickerId] || 1;
      if (currentCount <= 1) {
        return {
          ...state,
          stickers: { ...state.stickers, [action.stickerId]: 'owned' },
          duplicateCount: { ...state.duplicateCount, [action.stickerId]: 0 },
          lastUpdated: new Date().toISOString()
        };
      }
      return {
        ...state,
        duplicateCount: { ...state.duplicateCount, [action.stickerId]: currentCount - 1 },
        lastUpdated: new Date().toISOString()
      };
    }

    case 'UPDATE_NOTE':
      return { ...state, notes: { ...state.notes, [action.stickerId]: action.note }, lastUpdated: new Date().toISOString() };

    case 'ADD_TRADE_OFFER':
      return { ...state, tradeOffers: [...state.tradeOffers, action.offer], lastUpdated: new Date().toISOString() };

    case 'REMOVE_TRADE_OFFER':
      return { ...state, tradeOffers: state.tradeOffers.filter(offer => offer.id !== action.id), lastUpdated: new Date().toISOString() };

    case 'ADD_PURCHASE':
      return { ...state, purchaseHistory: [...state.purchaseHistory, action.record], lastUpdated: new Date().toISOString() };

    case 'RESET_ALBUM':
      return { ...initialState, lastUpdated: new Date().toISOString() };

    case 'LOAD_STATE':
      return action.state;

    default:
      return state;
  }
}

interface AlbumContextType {
  state: AlbumState;
  stickers: Sticker[];
  teams: typeof teamsData;
  toggleSticker: (stickerId: string) => void;
  setStickerStatus: (stickerId: string, status: StickerStatus) => void;
  incrementDuplicate: (stickerId: string) => void;
  decrementDuplicate: (stickerId: string) => void;
  updateNote: (stickerId: string, note: string) => void;
  addTradeOffer: (offer: Omit<TradeOffer, 'id' | 'createdAt'>) => void;
  removeTradeOffer: (id: string) => void;
  addPurchase: (record: Omit<PurchaseRecord, 'id' | 'date'>) => void;
  resetAlbum: () => void;
  getStats: () => {
    total: number;
    owned: number;
    repeated: number;
    missing: number;
    percentage: number;
    totalTeams: number;
    completedTeams: number;
  };
  getMissingStickers: () => Sticker[];
  getRepeatedStickers: () => Sticker[];
  getTeamProgress: (teamCode: string) => { owned: number; total: number };
}

const AlbumContext = createContext<AlbumContextType | undefined>(undefined);

function loadInitialState(): AlbumState {
  try {
    const savedState = localStorage.getItem('panini-album-2026-v3');
    if (savedState) {
      const { stickerVariants: _, ...parsed } = JSON.parse(savedState);
      return {
        ...parsed,
        tradeOffers: (parsed.tradeOffers || []).map((o: any) => ({ ...o, createdAt: new Date(o.createdAt) })),
        purchaseHistory: (parsed.purchaseHistory || []).map((r: any) => ({ ...r, date: new Date(r.date) })),
        duplicateCount: parsed.duplicateCount || {},
        lastUpdated: parsed.lastUpdated || new Date().toISOString(),
      };
    }
    const oldState = localStorage.getItem('panini-album-2026-v2');
    if (oldState) {
      const { stickerVariants: _, ...parsedClean } = JSON.parse(oldState);
      const migrated: AlbumState = {
        ...parsedClean,
        duplicateCount: parsedClean.duplicateCount || {},
        tradeOffers: (parsedClean.tradeOffers || []).map((o: any) => ({ ...o, createdAt: new Date(o.createdAt) })),
        purchaseHistory: (parsedClean.purchaseHistory || []).map((r: any) => ({ ...r, date: new Date(r.date) })),
        lastUpdated: new Date().toISOString(),
      };
      localStorage.setItem('panini-album-2026-v3', JSON.stringify(migrated));
      localStorage.removeItem('panini-album-2026-v2');
      console.log('Migrated from v2 to v3');
      return migrated;
    }
  } catch (e) {
    console.error('Failed to load saved state', e);
  }
  return initialState;
}

export function AlbumProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(albumReducer, initialState, () => loadInitialState());
  const [stickers] = React.useState(() => generateAllStickers());

  useEffect(() => {
    try {
      localStorage.setItem('panini-album-2026-v3', JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save state to localStorage');
    }
  }, [state]);

  const toggleSticker = (stickerId: string) => {
    dispatch({ type: 'TOGGLE_STICKER', stickerId });
  };

  const setStickerStatus = (stickerId: string, status: StickerStatus) => {
    dispatch({ type: 'SET_STICKER_STATUS', stickerId, status });
  };

  const incrementDuplicate = (stickerId: string) => {
    dispatch({ type: 'INCREMENT_DUPLICATE', stickerId });
  };

  const decrementDuplicate = (stickerId: string) => {
    dispatch({ type: 'DECREMENT_DUPLICATE', stickerId });
  };

  const updateNote = (stickerId: string, note: string) => {
    dispatch({ type: 'UPDATE_NOTE', stickerId, note });
  };

  const addTradeOffer = (offer: Omit<TradeOffer, 'id' | 'createdAt'>) => {
    const newOffer: TradeOffer = {
      ...offer,
      id: `trade-${Date.now()}`,
      createdAt: new Date()
    };
    dispatch({ type: 'ADD_TRADE_OFFER', offer: newOffer });
  };

  const removeTradeOffer = (id: string) => {
    dispatch({ type: 'REMOVE_TRADE_OFFER', id });
  };

  const addPurchase = (record: Omit<PurchaseRecord, 'id' | 'date'>) => {
    const newRecord: PurchaseRecord = {
      ...record,
      id: `purchase-${Date.now()}`,
      date: new Date()
    };
    dispatch({ type: 'ADD_PURCHASE', record: newRecord });
  };

  const resetAlbum = () => {
    dispatch({ type: 'RESET_ALBUM' });
  };

  const getStats = () => {
    const total = stickers.length;
    const owned = stickers.filter(s => state.stickers[s.id] === 'owned' || state.stickers[s.id] === 'repeated').length;
    const repeated = stickers.filter(s => state.stickers[s.id] === 'repeated').length;
    const missing = total - owned;
    const percentage = Math.round((owned / total) * 100);

    let completedTeams = 0;
    teamsData.forEach(team => {
      const teamStickers = team.stickers.map(s => s.id);
      const ownedTeamStickers = teamStickers.filter(id =>
        state.stickers[id] === 'owned' || state.stickers[id] === 'repeated'
      ).length;
      if (ownedTeamStickers === team.stickers.length) {
        completedTeams++;
      }
    });

    return { total, owned, repeated, missing, percentage, totalTeams: 48, completedTeams };
  };

  const getMissingStickers = () => {
    return stickers.filter(s => !state.stickers[s.id] || state.stickers[s.id] === 'missing');
  };

  const getRepeatedStickers = () => {
    return stickers.filter(s => state.stickers[s.id] === 'repeated');
  };

  const getTeamProgress = (teamCode: string) => {
    const team = teamsData.find(t => t.code === teamCode);
    if (!team) return { owned: 0, total: 20 };

    const teamStickerIds = team.stickers.map(s => s.id);
    const owned = teamStickerIds.filter(id =>
      state.stickers[id] === 'owned' || state.stickers[id] === 'repeated'
    ).length;
    return { owned, total: team.stickers.length };
  };

  return (
    <AlbumContext.Provider value={{
      state,
      stickers,
      teams: teamsData,
      toggleSticker,
      setStickerStatus,
      incrementDuplicate,
      decrementDuplicate,
      updateNote,
      addTradeOffer,
      removeTradeOffer,
      addPurchase,
      resetAlbum,
      getStats,
      getMissingStickers,
      getRepeatedStickers,
      getTeamProgress
    }}>
      {children}
    </AlbumContext.Provider>
  );
}

export function useAlbum() {
  const context = useContext(AlbumContext);
  if (!context) {
    throw new Error('useAlbum must be used within an AlbumProvider');
  }
  return context;
}
