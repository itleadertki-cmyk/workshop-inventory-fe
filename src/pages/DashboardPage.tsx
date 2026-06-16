import { Activity, Bell, CheckCircle2, Database, FileBarChart, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { modules } from '../features/inventory/data';
import { useAuditEvents, useNotifications } from '../features/inventory/hooks';

export function DashboardPage() {
  const { data: audit = [] } = useAuditEvents();
  const { data: notifications = [] } = useNotifications();
  const unread = notifications.filter((item) => !item.read).length;

  const kpis = [
    { label: 'Modules', value: modules.length, icon: Database, tone: 'text-blue-700 bg-blue-50' },
    { label: 'Roles', value: 5, icon: Users, tone: 'text-emerald-700 bg-emerald-50' },
    { label: 'Pending approvals', value: 3, icon: CheckCircle2, tone: 'text-amber-700 bg-amber-50' },
    { label: 'Unread alerts', value: unread, icon: Bell, tone: 'text-red-700 bg-red-50' },
  ];

  return (
    <div className="grid gap-4">
      <section className="rounded-2xl bg-slate-900 p-5 text-white">
        <p className="text-sm text-slate-300">AI Migration & New Project Requirement Inventory</p>
        <h1 className="mt-2 text-2xl font-semibold">Business Process Admin Dashboard</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300">CRUD modules, transaction flows, approval tracking, reports, notifications, audit trail, API integration surface, and future upgrade roadmap.</p>
      </section>
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="KPI cards">
        {kpis.map((kpi) => (
          <article key={kpi.label} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{kpi.label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">{kpi.value}</p>
              </div>
              <span className={`rounded-xl p-3 ${kpi.tone}`}><kpi.icon className="h-5 w-5" /></span>
            </div>
          </article>
        ))}
      </section>
      <section className="grid gap-4 lg:grid-cols-[1.4fr_.8fr]">
        <div className="card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Module coverage</h2>
            <FileBarChart className="h-5 w-5 text-slate-400" />
          </div>
          <div className="grid gap-2">
            {modules.map((module) => (
              <Link key={module.id} to={module.route} className="rounded-lg border border-slate-200 p-3 hover:border-primary-600 hover:bg-primary-50">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{module.name}</p>
                    <p className="text-xs text-slate-600">{module.description}</p>
                  </div>
                  <span className="badge border-slate-300 bg-white text-slate-700">{module.kind}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Recent activities</h2>
            <Activity className="h-5 w-5 text-slate-400" />
          </div>
          <ol className="grid gap-3">
            {audit.map((event) => (
              <li key={event.id} className="border-l-2 border-primary-600 pl-3">
                <p className="text-sm font-medium text-slate-900">{event.action} · {event.target}</p>
                <p className="text-xs text-slate-500">{event.actor} · {event.at}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
