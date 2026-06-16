import { X } from 'lucide-react';
import { useLayoutStore } from '../../stores/layoutStore';

export function ConfigDrawer() {
  const { configOpen, setConfigOpen, sidebarMode, setSidebarMode, density, setDensity, themeColor, setThemeColor } = useLayoutStore();
  if (!configOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/30" role="dialog" aria-modal="true" aria-label="Configuration drawer" onClick={() => setConfigOpen(false)}>
      <aside className="ml-auto h-full w-full max-w-sm bg-white p-4 shadow-xl" onClick={(event) => event.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">Interface settings</h2>
          <button className="btn px-2" aria-label="Close configuration" onClick={() => setConfigOpen(false)}><X className="h-4 w-4" /></button>
        </div>
        <div className="grid gap-4">
          <label className="grid gap-1">
            <span className="label">Sidebar mode</span>
            <select className="input" value={sidebarMode} onChange={(event) => setSidebarMode(event.target.value as typeof sidebarMode)}>
              <option value="expanded">Vertical Expanded</option>
              <option value="collapsed">Vertical Collapsed</option>
              <option value="horizontal">Horizontal</option>
            </select>
          </label>
          <label className="grid gap-1">
            <span className="label">Density</span>
            <select className="input" value={density} onChange={(event) => setDensity(event.target.value as typeof density)}>
              <option value="compact">Compact</option>
              <option value="comfortable">Comfortable</option>
            </select>
          </label>
          <label className="grid gap-1">
            <span className="label">Accent color</span>
            <input className="h-10 w-full rounded-lg border border-slate-300 p-1" type="color" value={themeColor} onChange={(event) => setThemeColor(event.target.value)} />
          </label>
          <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">Theme uses CSS variables and Tailwind v4 color mapping. Keep accent contrast WCAG AA readable.</p>
        </div>
      </aside>
    </div>
  );
}
