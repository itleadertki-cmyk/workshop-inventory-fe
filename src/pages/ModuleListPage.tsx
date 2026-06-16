import { Download, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { modules } from '../features/inventory/data';

export function ModuleListPage() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">Business Modules</h1>
          <p className="text-sm text-slate-600">All generated modules from business process inventory.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn"><Download className="h-4 w-4" /> Export</button>
          <Link className="btn btn-primary" to="/modules/master-data/new"><Plus className="h-4 w-4" /> New record</Link>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <Link key={module.id} to={module.route} className="card p-4 hover:border-primary-600">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{module.name}</p>
                <p className="mt-1 text-sm text-slate-600">{module.description}</p>
              </div>
              <span className="badge border-slate-300 bg-slate-50 text-slate-700">{module.kind}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {module.capabilities.slice(0, 5).map((capability) => <span key={capability} className="badge border-primary-100 bg-primary-50 text-primary-700">{capability}</span>)}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
