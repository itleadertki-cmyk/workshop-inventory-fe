import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SelectField } from '../components/form/SelectField';
import { TextField } from '../components/form/TextField';
import { findModule } from '../features/inventory/data';
import { useRecord, useSaveRecord } from '../features/inventory/hooks';
import type { RecordStatus } from '../types/domain';

const statuses: RecordStatus[] = ['Draft', 'Submitted', 'Pending', 'Approved', 'Rejected', 'Completed', 'Active', 'Archived'];

export function RecordFormPage() {
  const { moduleId = 'master-data', recordId } = useParams();
  const module = findModule(moduleId);
  const navigate = useNavigate();
  const { data: record } = useRecord(module.id, recordId ?? '');
  const saveRecord = useSaveRecord(module.id);
  const [form, setForm] = useState({ code: '', name: '', status: 'Draft' as RecordStatus, owner: 'Admin User', amount: '0', notes: '' });

  useEffect(() => {
    if (record) {
      setForm({
        code: record.code,
        name: record.name,
        status: record.status,
        owner: record.owner,
        amount: String(record.amount ?? 0),
        notes: record.notes ?? '',
      });
    }
  }, [record]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    saveRecord.mutate(
      { id: recordId, moduleId: module.id, ...form, amount: Number(form.amount) },
      { onSuccess: (saved) => navigate(`/modules/${module.id}/${saved.id}`) },
    );
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div>
        <h1 className="text-xl font-semibold">{recordId ? 'Edit' : 'Create'} {module.name} Record</h1>
        <p className="text-sm text-slate-600">Validation, draft support, and audit trail-ready fields.</p>
      </div>
      <section className="card grid gap-4 p-4 md:grid-cols-2">
        <TextField label="Code" value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value })} required />
        <TextField label="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
        <SelectField label="Status" options={statuses} value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as RecordStatus })} />
        <TextField label="Owner" value={form.owner} onChange={(event) => setForm({ ...form, owner: event.target.value })} required />
        <TextField label="Amount" type="number" value={form.amount} onChange={(event) => setForm({ ...form, amount: event.target.value })} />
        <label className="grid gap-1 md:col-span-2">
          <span className="label">Notes</span>
          <textarea className="input min-h-28 py-2" value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
        </label>
      </section>
      <div className="flex justify-end gap-2">
        <button className="btn" type="button" onClick={() => navigate(-1)}>Cancel</button>
        <button className="btn" type="button" onClick={() => setForm({ ...form, status: 'Draft' })}>Save draft</button>
        <button className="btn btn-primary" type="submit" disabled={saveRecord.isPending}>Save</button>
      </div>
    </form>
  );
}
