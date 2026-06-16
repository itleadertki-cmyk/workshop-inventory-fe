import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface VisitedTab {
  path: string;
  label: string;
  state?: Record<string, unknown>;
}

interface TabState {
  tabs: VisitedTab[];
  addTab: (tab: VisitedTab) => void;
  closeTab: (path: string) => void;
  closeOthers: (path: string) => void;
  clearTabs: () => void;
  saveTabState: (path: string, state: Record<string, unknown>) => void;
}

export const useTabStore = create<TabState>()(
  persist(
    (set) => ({
      tabs: [{ path: '/', label: 'Dashboard' }],
      addTab: (tab) => set((state) => ({ tabs: state.tabs.some((item) => item.path === tab.path) ? state.tabs : [...state.tabs, tab] })),
      closeTab: (path) => set((state) => ({ tabs: state.tabs.filter((tab) => tab.path !== path) })),
      closeOthers: (path) => set((state) => ({ tabs: state.tabs.filter((tab) => tab.path === path) })),
      clearTabs: () => set({ tabs: [] }),
      saveTabState: (path, savedState) => set((state) => ({ tabs: state.tabs.map((tab) => (tab.path === path ? { ...tab, state: savedState } : tab)) })),
    }),
    { name: 'admin-process-tabs' },
  ),
);
