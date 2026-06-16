import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" aria-label="Authentication">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-primary-600 text-lg font-bold text-white">AI</div>
          <h1 className="text-xl font-semibold text-slate-900">Admin Process Inventory</h1>
          <p className="mt-1 text-sm text-slate-600">Secure business operations workspace</p>
        </div>
        <Outlet />
      </section>
    </main>
  );
}
