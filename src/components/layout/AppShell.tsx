import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { CommandPalette } from './CommandPalette';
import { ConfigDrawer } from './ConfigDrawer';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { VisitedTabs } from './VisitedTabs';
import { LoadingOverlay } from './LoadingOverlay';
import { navigation } from '../../features/inventory/data';
import { useKeyboardShortcut } from '../../hooks/useKeyboardShortcut';
import { useLayoutStore } from '../../stores/layoutStore';
import { useTabStore } from '../../stores/tabStore';

function flatten(items = navigation): { path: string; label: string }[] {
  return items.flatMap((item) => [
    ...(item.path && item.trackTab ? [{ path: item.path, label: item.label }] : []),
    ...(item.children ? flatten(item.children) : []),
  ]);
}

export function AppShell() {
  const location = useLocation();
  const { sidebarMode, density, themeColor, setCommandOpen } = useLayoutStore();
  const addTab = useTabStore((state) => state.addTab);

  useKeyboardShortcut('k', () => setCommandOpen(true));

  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', themeColor);
    document.body.classList.remove('compact', 'comfortable');
    document.body.classList.add(density);
  }, [density, themeColor]);

  useEffect(() => {
    const match = flatten().find((item) => item.path === location.pathname);
    if (match) addTab(match);
  }, [addTab, location.pathname]);

  const horizontal = sidebarMode === 'horizontal';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      {horizontal ? <Sidebar horizontal /> : null}
      <div className="flex">
        {!horizontal ? <Sidebar /> : null}
        <main className="min-w-0 flex-1" id="main-content">
          <VisitedTabs />
          <div style={{ padding: 'var(--page-gap)' }}>
            <Outlet />
          </div>
        </main>
      </div>
      <CommandPalette />
      <ConfigDrawer />
      <LoadingOverlay />
    </div>
  );
}
