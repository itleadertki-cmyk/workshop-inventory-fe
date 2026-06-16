import type { RecordStatus } from '../../types/domain';

const styles: Record<RecordStatus, string> = {
  Draft: 'border-slate-300 bg-slate-50 text-slate-700',
  Submitted: 'border-blue-300 bg-blue-50 text-blue-800',
  Pending: 'border-amber-300 bg-amber-50 text-amber-800',
  Approved: 'border-emerald-300 bg-emerald-50 text-emerald-800',
  Rejected: 'border-red-300 bg-red-50 text-red-800',
  Completed: 'border-indigo-300 bg-indigo-50 text-indigo-800',
  Active: 'border-emerald-300 bg-emerald-50 text-emerald-800',
  Archived: 'border-slate-300 bg-slate-100 text-slate-700',
};

export function StatusBadge({ status }: { status: RecordStatus }) {
  return <span className={`badge ${styles[status]}`}>{status}</span>;
}
