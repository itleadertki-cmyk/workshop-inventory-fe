import { GitBranch, Workflow } from 'lucide-react';

export function WorkflowEnginePage() {
  const steps = ['Draft', 'Submitted', 'Pending', 'Approved/Rejected', 'Completed'];
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="text-xl font-semibold">Workflow Engine Roadmap</h1>
        <p className="text-sm text-slate-600">Future dynamic approval flow and workflow builder surface.</p>
      </div>
      <section className="card p-4">
        <h2 className="mb-4 flex items-center gap-2 font-semibold"><Workflow className="h-4 w-4" /> Approval flow</h2>
        <div className="grid gap-3 md:grid-cols-5">
          {steps.map((step, index) => (
            <div key={step} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
              <GitBranch className="mx-auto mb-2 h-5 w-5 text-primary-600" />
              <p className="text-sm font-medium">{step}</p>
              <p className="text-xs text-slate-500">Step {index + 1}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
