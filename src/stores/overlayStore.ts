import { create } from 'zustand';

interface OverlayState {
  count: number;
  show: () => void;
  hide: () => void;
}

export const useOverlayStore = create<OverlayState>((set) => ({
  count: 0,
  show: () => set((state) => ({ count: state.count + 1 })),
  hide: () => set((state) => ({ count: Math.max(0, state.count - 1) })),
}));
