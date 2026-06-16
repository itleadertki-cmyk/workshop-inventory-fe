import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { AuthLayout } from '../layouts/AuthLayout';
import { RequireAuth } from './RequireAuth';

const DashboardPage = lazy(() => import('../pages/DashboardPage').then((module) => ({ default: module.DashboardPage })));
const ModuleListPage = lazy(() => import('../pages/ModuleListPage').then((module) => ({ default: module.ModuleListPage })));
const ModuleRecordsPage = lazy(() => import('../pages/ModuleRecordsPage').then((module) => ({ default: module.ModuleRecordsPage })));
const RecordDetailPage = lazy(() => import('../pages/RecordDetailPage').then((module) => ({ default: module.RecordDetailPage })));
const RecordFormPage = lazy(() => import('../pages/RecordFormPage').then((module) => ({ default: module.RecordFormPage })));
const RolesPage = lazy(() => import('../pages/RolesPage').then((module) => ({ default: module.RolesPage })));
const WorkflowEnginePage = lazy(() => import('../pages/WorkflowEnginePage').then((module) => ({ default: module.WorkflowEnginePage })));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })));
const LoginPage = lazy(() => import('../pages/auth/LoginPage').then((module) => ({ default: module.LoginPage })));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage').then((module) => ({ default: module.RegisterPage })));
const ForgotPasswordPage = lazy(() => import('../pages/auth/ForgotPasswordPage').then((module) => ({ default: module.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('../pages/auth/ResetPasswordPage').then((module) => ({ default: module.ResetPasswordPage })));

export const router = createBrowserRouter([
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { index: true, element: <Navigate to="login" replace /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { path: 'reset-password', element: <ResetPasswordPage /> },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <AppShell />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'modules', element: <ModuleListPage /> },
          { path: 'modules/:moduleId', element: <ModuleRecordsPage /> },
          { path: 'modules/:moduleId/new', element: <RecordFormPage /> },
          { path: 'modules/:moduleId/:recordId', element: <RecordDetailPage /> },
          { path: 'modules/:moduleId/:recordId/edit', element: <RecordFormPage /> },
          { path: 'workflow-engine', element: <WorkflowEnginePage /> },
          { path: 'roles', element: <RolesPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
