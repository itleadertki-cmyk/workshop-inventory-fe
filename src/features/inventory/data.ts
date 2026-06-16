import {
  Activity,
  Bell,
  Building2,
  ClipboardCheck,
  Database,
  FileBarChart,
  FileText,
  GitPullRequestArrow,
  LayoutDashboard,
  Plug,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
import type { AppModule, AuditEvent, InventoryRecord, NotificationItem } from '../../types/domain';
import type { NavItem } from '../../types/navigation';

const standardCrud = ['Create', 'Read', 'Update', 'Delete', 'Search', 'Filter', 'Sort', 'Pagination', 'Export'];

export const roles = ['Super Admin', 'Admin', 'Manager', 'Staff', 'Viewer'] as const;

export const modules: AppModule[] = [
  {
    id: 'master-data',
    name: 'Master Data',
    kind: 'master',
    description: 'Reusable reference records with full CRUD, search, filter, sort, pagination, and export.',
    route: '/modules/master-data',
    permissions: ['Super Admin', 'Admin', 'Manager'],
    capabilities: standardCrud,
  },
  {
    id: 'transactions',
    name: 'Transactions',
    kind: 'transaction',
    description: 'List, detail, create, edit, delete or cancel transaction flow.',
    route: '/modules/transactions',
    permissions: ['Super Admin', 'Admin', 'Manager', 'Staff'],
    capabilities: ['List', 'Detail', 'Create', 'Edit', 'Delete/Cancel', 'Validate', 'Process', 'Complete'],
  },
  {
    id: 'approvals',
    name: 'Approvals',
    kind: 'transaction',
    description: 'Draft to submitted to pending to approved or rejected to completed workflow.',
    route: '/modules/approvals',
    permissions: ['Super Admin', 'Admin', 'Manager'],
    capabilities: ['Draft', 'Submitted', 'Pending', 'Approved', 'Rejected', 'Completed'],
  },
  {
    id: 'reports',
    name: 'Reports',
    kind: 'report',
    description: 'Report list, detail, PDF export, and Excel export.',
    route: '/modules/reports',
    permissions: ['Super Admin', 'Admin', 'Manager', 'Viewer'],
    capabilities: ['Report List', 'Report Detail', 'Export PDF', 'Export Excel'],
  },
  {
    id: 'audit-trail',
    name: 'Audit Trail',
    kind: 'system',
    description: 'Login history, activity logs, CRUD tracking, and approval tracking.',
    route: '/modules/audit-trail',
    permissions: ['Super Admin', 'Admin'],
    capabilities: ['Login History', 'Activity Logs', 'CRUD Tracking', 'Approval Tracking'],
  },
  {
    id: 'notifications',
    name: 'Notifications',
    kind: 'system',
    description: 'In-app notification center with read and unread state.',
    route: '/modules/notifications',
    permissions: ['Super Admin', 'Admin', 'Manager', 'Staff', 'Viewer'],
    capabilities: ['In-app Notifications', 'Read/Unread Status'],
  },
  {
    id: 'integrations',
    name: 'Integrations',
    kind: 'system',
    description: 'ERP, CRM, HRIS, LMS, and Payment Gateway integration registry.',
    route: '/modules/integrations',
    permissions: ['Super Admin', 'Admin'],
    capabilities: ['List', 'Detail', 'Create', 'Update', 'Delete', 'Bulk Update', 'Bulk Delete', 'Export'],
  },
  {
    id: 'future-upgrades',
    name: 'Future Upgrades',
    kind: 'future',
    description: 'Workflow engine, AI features, enterprise features, SSO, OAuth, SAML, and MFA roadmap.',
    route: '/modules/future-upgrades',
    permissions: ['Super Admin'],
    capabilities: ['Workflow Builder', 'AI Search', 'AI Chatbot', 'AI Analytics', 'Multi Tenant', 'SSO', 'MFA'],
  },
];

export const records: InventoryRecord[] = modules.flatMap((module, index) => [
  {
    id: `${module.id}-001`,
    moduleId: module.id,
    code: `${module.id.toUpperCase().slice(0, 3)}-001`,
    name: `${module.name} Registration`,
    status: index % 2 === 0 ? 'Active' : 'Draft',
    owner: index % 2 === 0 ? 'Admin User' : 'Manager User',
    updatedAt: '2026-06-16',
    amount: (index + 1) * 1250,
    notes: 'Generated from business process inventory requirement.',
  },
  {
    id: `${module.id}-002`,
    moduleId: module.id,
    code: `${module.id.toUpperCase().slice(0, 3)}-002`,
    name: `${module.name} Approval`,
    status: index % 3 === 0 ? 'Pending' : 'Completed',
    owner: index % 3 === 0 ? 'Approver User' : 'Staff User',
    updatedAt: '2026-06-15',
    amount: (index + 1) * 900,
    notes: 'Supports list, detail, create, edit, and audit trail.',
  },
]);

export const auditEvents: AuditEvent[] = [
  { id: 'audit-1', actor: 'Admin User', action: 'Created', target: 'Master Data Registration', at: '2026-06-16 09:30' },
  { id: 'audit-2', actor: 'Manager User', action: 'Submitted', target: 'Transaction Approval', at: '2026-06-16 10:15' },
  { id: 'audit-3', actor: 'Approver User', action: 'Approved', target: 'Report Export', at: '2026-06-16 11:45' },
  { id: 'audit-4', actor: 'System', action: 'Sent notification', target: 'Pending Approval', at: '2026-06-16 12:05' },
];

export const notifications: NotificationItem[] = [
  { id: 'notif-1', title: 'Approval pending', body: 'Transaction Approval waits for manager review.', read: false, createdAt: '2026-06-16 10:20' },
  { id: 'notif-2', title: 'Export complete', body: 'Report export finished and is ready to download.', read: true, createdAt: '2026-06-16 09:10' },
  { id: 'notif-3', title: 'Integration warning', body: 'ERP connector needs credential rotation.', read: false, createdAt: '2026-06-15 17:00' },
];

export const navigation: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard, trackTab: true },
  {
    label: 'Business Modules',
    icon: Database,
    children: [
      { label: 'Master Data', path: '/modules/master-data', icon: Building2, trackTab: true },
      { label: 'Transactions', path: '/modules/transactions', icon: FileText, trackTab: true },
      { label: 'Approvals', path: '/modules/approvals', icon: ClipboardCheck, trackTab: true },
      { label: 'Reports', path: '/modules/reports', icon: FileBarChart, trackTab: true },
    ],
  },
  {
    label: 'System',
    icon: ShieldCheck,
    children: [
      { label: 'Audit Trail', path: '/modules/audit-trail', icon: Activity, trackTab: true },
      { label: 'Notifications', path: '/modules/notifications', icon: Bell, trackTab: true },
      { label: 'Integrations', path: '/modules/integrations', icon: Plug, trackTab: true },
    ],
  },
  {
    label: 'Roadmap',
    icon: GitPullRequestArrow,
    children: [
      { label: 'Future Upgrades', path: '/modules/future-upgrades', icon: Sparkles, trackTab: true },
      { label: 'Workflow Engine', path: '/workflow-engine', icon: Workflow, trackTab: true },
      { label: 'Roles & Permissions', path: '/roles', icon: Users, trackTab: true },
    ],
  },
];

export function findModule(moduleId?: string) {
  return modules.find((module) => module.id === moduleId) ?? modules[0];
}
