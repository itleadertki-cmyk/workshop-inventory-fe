import { Link, useParams } from 'react-router-dom';
import { Activity, FileText, Paperclip, Pencil } from 'lucide-react';
import { EmptyState } from '../components/ui/EmptyState';
import { StatusBadge } from '../components/ui/StatusBadge';
import { findModule } from '../features/inventory/data';
import { useAuditEvents, useRecord } from '../features/inventory/hooks';

export function RecordDetailPage() {
  const { moduleId = 'master-data', recordId = '' } = useParams();
  const module = findModule(moduleId);
  const { data: record, isLoading } = useRecord(module.id, recordId);
  const { data: audit = [] } = useAuditEvents();

  if (isLoading) return <p className="text-sm text-slate-600">Loading detail...</p>;
  if (!record) return <EmptyState title="Record not found" description="Selected record does not exist in mock inventory." />;

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{record.name}</h1>
          <p className="text-sm text-slate-600">{module.name} · {record.code}</p>
        </div>
        <Link className="btn btn-primary" to={`/modules/${module.id}/${record.id}/edit`}><Pencil className="h-4 w-4" /> Edit</Link>
      </div>
      <section className="grid gap-4 lg:grid-cols-[1fr_.8fr]">
        <article className="card p-4">
          <h2 className="mb-3 flex items-center gap-2 font-semibold"><FileText className="h-4 w-4" /> Detail</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div><dt className="label">Status</dt><dd className="mt-1"><StatusBadge status={record.status} /></dd></div>
            <div><dt className="label">Owner</dt><dd className="mt-1 text-sm text-slate-900">{record.owner}</dd></div>
            <div><dt className="label">Updated</dt><dd className="mt-1 text-sm text-slate-900">{record.updatedAt}</dd></div>
            <div><dt className="label">Amount</dt><dd className="mt-1 text-sm text-slate-900">{record.amount?.toLocaleString()}</dd></div>
            <div className="sm:col-span-2"><dt className="label">Notes</dt><dd className="mt-1 text-sm text-slate-700">{record.notes}</dd></div>
          </dl>
        </article>
        <article className="card p-4">
          <h2 className="mb-3 flex items-center gap-2 font-semibold"><Paperclip className="h-4 w-4" /> Related records</h2>
          <div className="grid gap-2 text-sm text-slate-600">
            <p>Approval workflow: Draft → Submitted → Pending → Approved/Rejected → Completed</p>
            <p>Attachments: business-requirements.pdf, export-template.xlsx</p>
          </div>
        </article>
      </section>
      <section className="card p-4">
        <h2 className="mb-3 flex items-center gap-2 font-semibold"><Activity className="h-4 w-4" /> Activity logs</h2>
        <ol className="grid gap-3">
          {audit.map((event) => (
            <li key={event.id} className="border-l-2 border-primary-600 pl-3 text-sm">
              <p className="font-medium text-slate-900">{event.action} · {event.target}</p>
              <p className="text-xs text-slate-500">{event.actor} · {event.at}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
