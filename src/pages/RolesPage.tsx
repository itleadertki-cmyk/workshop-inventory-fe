import { roles, modules } from '../features/inventory/data';

export function RolesPage() {
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="text-xl font-semibold">Roles & Permissions</h1>
        <p className="text-sm text-slate-600">Generated permission matrix for Super Admin, Admin, Manager, Staff, and Viewer.</p>
      </div>
      <section className="card overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr><th className="px-4 py-3">Module</th>{roles.map((role) => <th key={role} className="px-4 py-3">{role}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {modules.map((module) => (
              <tr key={module.id}>
                <td className="px-4 py-3 font-medium">{module.name}</td>
                {roles.map((role) => <td key={role} className="px-4 py-3">{module.permissions.includes(role) ? 'Allowed' : 'Restricted'}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
