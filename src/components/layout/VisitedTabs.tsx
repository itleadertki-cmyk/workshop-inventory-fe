import { X } from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTabStore } from '../../stores/tabStore';

export function VisitedTabs() {
  const location = useLocation();
  const navigate = useNavigate();
  const { tabs, closeTab, closeOthers, clearTabs } = useTabStore();

  if (!tabs.length) return null;

  return (
    <div className="sticky top-14 z-10 flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2" aria-label="Visited tabs">
      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
        {tabs.map((tab) => (
          <div key={tab.path} className={`flex shrink-0 items-center rounded-lg border bg-white text-sm ${location.pathname === tab.path ? 'border-primary-600 text-primary-700' : 'border-slate-200 text-slate-600'}`}>
            <NavLink to={tab.path} className="px-3 py-1.5">{tab.label}</NavLink>
            <button className="px-1.5 py-1.5" aria-label={`Close ${tab.label}`} onClick={() => {
              closeTab(tab.path);
              if (location.pathname === tab.path) navigate('/');
            }}>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
      <div className="ml-auto hidden shrink-0 items-center gap-2 sm:flex">
        <button className="btn py-1 text-xs" onClick={() => closeOthers(location.pathname)}>Close others</button>
        <button className="btn py-1 text-xs" onClick={clearTabs}>Clear all</button>
      </div>
    </div>
  );
}
