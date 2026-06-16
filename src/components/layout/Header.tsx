import { LogOut, Menu, Search, Settings, UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { useLayoutStore } from '../../stores/layoutStore';

export function Header() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const { setCommandOpen, setConfigOpen, sidebarMode, setSidebarMode } = useLayoutStore();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur" role="banner">
      <div className="flex h-14 items-center gap-2 px-3 sm:px-4">
        <button
          className="btn px-2"
          aria-label="Toggle sidebar mode"
          onClick={() => setSidebarMode(sidebarMode === 'collapsed' ? 'expanded' : 'collapsed')}
        >
          <Menu className="h-4 w-4" />
        </button>
        <button className="flex items-center gap-2 font-semibold text-slate-900" onClick={() => navigate('/')}>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary-600 text-sm text-white">AI</span>
          <span className="hidden sm:inline">Admin Process Inventory</span>
        </button>
        <button className="btn ml-auto min-w-0 justify-start text-slate-500 sm:w-72" onClick={() => setCommandOpen(true)}>
          <Search className="h-4 w-4" />
          <span className="truncate">Search pages and modules</span>
          <kbd className="ml-auto hidden rounded border border-slate-300 px-1.5 py-0.5 text-xs sm:inline">Ctrl K</kbd>
        </button>
        <button className="btn px-2" aria-label="Open configuration" onClick={() => setConfigOpen(true)}>
          <Settings className="h-4 w-4" />
        </button>
        <div className="hidden items-center gap-2 border-l border-slate-200 pl-3 sm:flex">
          <UserCircle className="h-5 w-5 text-slate-500" aria-hidden="true" />
          <div className="text-xs leading-tight">
            <p className="font-semibold text-slate-900">{user?.name ?? 'Guest'}</p>
            <p className="text-slate-500">{user?.role ?? 'Viewer'}</p>
          </div>
          <button
            className="btn px-2"
            aria-label="Logout"
            onClick={() => {
              logout();
              navigate('/auth/login');
            }}
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
