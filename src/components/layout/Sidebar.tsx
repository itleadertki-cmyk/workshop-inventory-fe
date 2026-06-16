import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { navigation } from '../../features/inventory/data';
import { useLayoutStore } from '../../stores/layoutStore';
import type { NavItem } from '../../types/navigation';

function NavGroup({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const [open, setOpen] = useState(true);
  const Icon = item.icon;

  if (!item.children) {
    return (
      <NavLink
        to={item.path ?? '/'}
        className={({ isActive }) => `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-700 hover:bg-slate-100'}`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        {!collapsed ? <span>{item.label}</span> : null}
      </NavLink>
    );
  }

  return (
    <div>
      <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100" onClick={() => setOpen(!open)}>
        <Icon className="h-4 w-4 shrink-0" />
        {!collapsed ? <span>{item.label}</span> : null}
        {!collapsed ? <ChevronDown className={`ml-auto h-4 w-4 transition ${open ? 'rotate-180' : ''}`} /> : null}
      </button>
      {open && !collapsed ? (
        <div className="mt-1 grid gap-1 pl-4">
          {item.children.map((child) => <NavGroup key={child.label} item={child} collapsed={false} />)}
        </div>
      ) : null}
    </div>
  );
}

export function Sidebar({ horizontal = false }: { horizontal?: boolean }) {
  const sidebarMode = useLayoutStore((state) => state.sidebarMode);
  const collapsed = sidebarMode === 'collapsed';

  if (horizontal) {
    return (
      <nav className="sticky top-14 z-20 overflow-x-auto border-b border-slate-200 bg-white px-3 py-2" aria-label="Primary horizontal navigation">
        <div className="flex gap-2">
          {navigation.flatMap((item) => item.children ?? [item]).map((item) => (
            <NavLink key={item.label} to={item.path ?? '/'} className={({ isActive }) => `btn whitespace-nowrap ${isActive ? 'border-primary-600 text-primary-700' : ''}`}>
              <item.icon className="h-4 w-4" /> {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <aside className={`${collapsed ? 'w-16' : 'w-64'} sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-2 transition-all md:block`} aria-label="Primary navigation">
      <nav className="grid gap-1">
        {navigation.map((item) => <NavGroup key={item.label} item={item} collapsed={collapsed} />)}
      </nav>
    </aside>
  );
}
