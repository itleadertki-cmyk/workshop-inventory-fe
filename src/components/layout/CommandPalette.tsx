import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { navigation } from '../../features/inventory/data';
import { useLayoutStore } from '../../stores/layoutStore';
import type { NavItem } from '../../types/navigation';

function flatten(items: NavItem[]): NavItem[] {
  return items.flatMap((item) => [...(item.path ? [item] : []), ...(item.children ? flatten(item.children) : [])]);
}

export function CommandPalette() {
  const navigate = useNavigate();
  const { commandOpen, setCommandOpen } = useLayoutStore();
  const [query, setQuery] = useState('');
  const items = useMemo(() => flatten(navigation).filter((item) => item.label.toLowerCase().includes(query.toLowerCase())), [query]);

  if (!commandOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/40 p-4" role="dialog" aria-modal="true" aria-label="Command palette" onClick={() => setCommandOpen(false)}>
      <div className="mx-auto mt-20 max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <label className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <span className="sr-only">Search navigation</span>
          <input className="w-full text-sm outline-none" autoFocus placeholder="Search pages..." value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => event.key === 'Escape' && setCommandOpen(false)} />
        </label>
        <div className="max-h-80 overflow-y-auto p-2">
          {items.map((item) => (
            <button key={item.path} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-100" onClick={() => { navigate(item.path!); setCommandOpen(false); }}>
              <item.icon className="h-4 w-4 text-slate-500" />
              {item.label}
            </button>
          ))}
          {!items.length ? <p className="p-4 text-sm text-slate-500">No results found.</p> : null}
        </div>
      </div>
    </div>
  );
}
