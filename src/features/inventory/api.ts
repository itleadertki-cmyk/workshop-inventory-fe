import { auditEvents, modules, notifications, records } from './data';
import type { InventoryRecord } from '../../types/domain';

const wait = (ms = 180) => new Promise((resolve) => window.setTimeout(resolve, ms));

export interface RecordFilters {
  search?: string;
  status?: string;
}

export async function listModules() {
  await wait();
  return modules;
}

export async function listRecords(moduleId: string, filters: RecordFilters = {}) {
  await wait();
  const search = filters.search?.toLowerCase() ?? '';
  return records.filter((record) => {
    const matchesModule = record.moduleId === moduleId;
    const matchesSearch = !search || [record.name, record.code, record.owner, record.status].some((value) => value.toLowerCase().includes(search));
    const matchesStatus = !filters.status || record.status === filters.status;
    return matchesModule && matchesSearch && matchesStatus;
  });
}

export async function getRecord(moduleId: string, id: string) {
  await wait();
  return records.find((record) => record.moduleId === moduleId && record.id === id) ?? null;
}

export async function saveRecord(record: Partial<InventoryRecord>) {
  await wait(260);
  return {
    id: record.id ?? `${record.moduleId}-${Date.now()}`,
    moduleId: record.moduleId ?? 'master-data',
    code: record.code ?? 'NEW-001',
    name: record.name ?? 'Untitled Record',
    status: record.status ?? 'Draft',
    owner: record.owner ?? 'Admin User',
    updatedAt: new Date().toISOString().slice(0, 10),
    amount: record.amount ?? 0,
    notes: record.notes ?? '',
  } satisfies InventoryRecord;
}

export async function deleteRecord() {
  await wait(220);
  return { ok: true };
}

export async function listAuditEvents() {
  await wait();
  return auditEvents;
}

export async function listNotifications() {
  await wait();
  return notifications;
}
