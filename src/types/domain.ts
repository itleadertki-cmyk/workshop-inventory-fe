export type Role = 'Super Admin' | 'Admin' | 'Manager' | 'Staff' | 'Viewer';
export type ModuleKind = 'master' | 'transaction' | 'report' | 'system' | 'future';
export type RecordStatus = 'Draft' | 'Submitted' | 'Pending' | 'Approved' | 'Rejected' | 'Completed' | 'Active' | 'Archived';

export interface AppModule {
  id: string;
  name: string;
  kind: ModuleKind;
  description: string;
  route: string;
  permissions: Role[];
  capabilities: string[];
}

export interface InventoryRecord {
  id: string;
  moduleId: string;
  code: string;
  name: string;
  status: RecordStatus;
  owner: string;
  updatedAt: string;
  amount?: number;
  notes?: string;
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: string;
  target: string;
  at: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}
