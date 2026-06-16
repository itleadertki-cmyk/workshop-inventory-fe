import { Download, Eye, FilePlus2, Pencil, Trash2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SelectField } from '../components/form/SelectField';
import { TextField } from '../components/form/TextField';
import { EmptyState } from '../components/ui/EmptyState';
import { StatusBadge } from '../components/ui/StatusBadge';
import { findModule } from '../features/inventory/data';
import { useDeleteRecord, useRecords } from '../features/inventory/hooks';
import { useTabState } from '../hooks/useTabState';

const statuses = ['', 'Draft', 'Submitted', 'Pending', 'Approved', 'Rejected', 'Completed', 'Active', 'Archived'];

export function ModuleRecordsPage() {
  const { moduleId = 'master-data' } = useParams();
  const module = findModule(moduleId);
  const [filters, setFilters] = useTabState(`module:${module.id}`, { search: '', status: '' });
  const { data: records = [], isLoading } = useRecords(module.id, filters);
  const deleteRecord = useDeleteRecord(module.id);

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{module.name}</h1>
          <p className="text-sm text-slate-600">{module.description}</p>
        </div>
        <div className="flex gap-2">
          <button className="btn"><Download className="h-4 w-4" /> Export</button>
          <Link className="btn btn-primary" to={`/modules/${module.id}/new`}><FilePlus2 className="h-4 w-4" /> Create</Link>
        </div>
      </div>
      <section className="card grid gap-3 p-4" aria-label="Filters">
        <div className="grid gap-3 md:grid-cols-3">
          <TextField label="Search" value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} placeholder="Search code, name, owner" />
          <SelectField label="Status" options={statuses} value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })} />
          <div>
            <p className="label mb-1">Capabilities</p>
            <div className="flex flex-wrap gap-1">
              {module.capabilities.slice(0, 4).map((capability) => <span key={capability} className="badge border-slate-300 bg-slate-50 text-slate-700">{capability}</span>)}
            </div>
          </div>
        </div>
      </section>
      <section className="card overflow-hidden" aria-label="Records table">
        {isLoading ? <p className="p-4 text-sm text-slate-600">Loading records...</p> : records.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Owner</th>
                  <th className="px-4 py-3">Updated</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {records.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">{record.code}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{record.name}</td>
                    <td className="px-4 py-3"><StatusBadge status={record.status} /></td>
                    <td className="px-4 py-3 text-slate-600">{record.owner}</td>
                    <td className="px-4 py-3 text-slate-600">{record.updatedAt}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Link className="btn px-2 py-1" to={`/modules/${module.id}/${record.id}`} aria-label={`View ${record.name}`}><Eye className="h-4 w-4" /></Link>
                        <Link className="btn px-2 py-1" to={`/modules/${module.id}/${record.id}/edit`} aria-label={`Edit ${record.name}`}><Pencil className="h-4 w-4" /></Link>
                        <button className="btn px-2 py-1" aria-label={`Delete ${record.name}`} onClick={() => deleteRecord.mutate()}><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <EmptyState title="No records" description="Try another search or create a new record." />}
      </section>
    </div>
  );
}
