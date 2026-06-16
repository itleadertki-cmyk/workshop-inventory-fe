import { Inbox } from 'lucide-react';

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="card flex flex-col items-center justify-center gap-2 p-8 text-center">
      <Inbox className="h-8 w-8 text-slate-400" aria-hidden="true" />
      <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
      <p className="max-w-sm text-sm text-slate-600">{description}</p>
    </div>
  );
}
