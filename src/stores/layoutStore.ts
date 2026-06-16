import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type SidebarMode = 'expanded' | 'collapsed' | 'horizontal';
type Density = 'compact' | 'comfortable';

interface LayoutState {
  sidebarMode: SidebarMode;
  density: Density;
  themeColor: string;
  commandOpen: boolean;
  configOpen: boolean;
  setSidebarMode: (mode: SidebarMode) => void;
  setDensity: (density: Density) => void;
  setThemeColor: (color: string) => void;
  setCommandOpen: (open: boolean) => void;
  setConfigOpen: (open: boolean) => void;
}

export const useLayoutStore = create<LayoutState>()(
  persist(
    (set) => ({
      sidebarMode: 'expanded',
      density: 'compact',
      themeColor: '#2563eb',
      commandOpen: false,
      configOpen: false,
      setSidebarMode: (sidebarMode) => set({ sidebarMode }),
      setDensity: (density) => set({ density }),
      setThemeColor: (themeColor) => set({ themeColor }),
      setCommandOpen: (commandOpen) => set({ commandOpen }),
      setConfigOpen: (configOpen) => set({ configOpen }),
    }),
    { name: 'admin-process-layout', partialize: ({ sidebarMode, density, themeColor }) => ({ sidebarMode, density, themeColor }) },
  ),
);
