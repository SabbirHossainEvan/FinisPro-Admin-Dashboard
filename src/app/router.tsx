/**
 * Application Router
 * 
 * Centralized routing configuration with lazy loading for better performance.
 * All routes import from feature modules, not old src/pages structure.
 */

import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

// Lazy load feature pages for code splitting
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage').then(m => ({ default: m.SuperAdminDashboard })));
const CompanySelectionPage = lazy(() => import('@/features/dashboard/pages/CompanySelectionPage').then(m => ({ default: m.CompanySelectionPage })));
const ProjectsPage = lazy(() => import('@/features/projects/pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('@/features/projects/pages/ProjectDetailPage').then(m => ({ default: m.ProjectDetailPage })));
const CompaniesPage = lazy(() => import('@/features/companies/pages/CompaniesPage').then(m => ({ default: m.CompaniesPage })));
const CompanyDetailPage = lazy(() => import('@/features/companies/pages/CompanyDetailPage').then(m => ({ default: m.CompanyDetailPage })));
const ApprovalDashboardPage = lazy(() => import('@/features/approvals/pages/ApprovalDashboardPage').then(m => ({ default: m.ApprovalDashboardPage })));
const WorkforcePage = lazy(() => import('@/features/workforce/pages/WorkforcePage').then(m => ({ default: m.WorkforcePage })));
const WorkerDetailPage = lazy(() => import('@/features/workforce/pages/WorkerDetailPage').then(m => ({ default: m.WorkerDetailPage })));
const TimeTrackingPage = lazy(() => import('@/features/time-tracking/pages/TimeTrackingPage').then(m => ({ default: m.TimeTrackingPage })));
const AttendancePage = lazy(() => import('@/features/time-tracking/pages/AttendancePage').then(m => ({ default: m.AttendancePage })));
const TimeAdjustmentRequestsPage = lazy(() => import('@/features/time-tracking/pages/TimeAdjustmentRequestsPage').then(m => ({ default: m.TimeAdjustmentRequestsPage })));
const PayrollPage = lazy(() => import('@/features/payroll/pages/PayrollPage').then(m => ({ default: m.PayrollPage })));
const PayrollConfigurationPage = lazy(() => import('@/features/payroll/pages/PayrollConfigurationPage').then(m => ({ default: m.PayrollConfigurationPage })));
const GeofencingPage = lazy(() => import('@/features/geofencing/pages/GeofencingPage').then(m => ({ default: m.GeofencingPage })));
const ExpensesPage = lazy(() => import('@/features/expenses/pages/ExpensesPage').then(m => ({ default: m.ExpensesPage })));
const ReportsPage = lazy(() => import('@/features/reports/pages/ReportsPage').then(m => ({ default: m.ReportsPage })));
const ChatPage = lazy(() => import('@/features/chat/pages/ChatPage').then(m => ({ default: m.ChatPage })));
const AdminsPage = lazy(() => import('@/features/admin-management/pages/AdminsPage').then(m => ({ default: m.AdminsPage })));
const AdminDetailPage = lazy(() => import('@/features/admin-management/pages/AdminDetailPage').then(m => ({ default: m.AdminDetailPage })));
const ManagersPage = lazy(() => import('@/features/admin-management/pages/ManagersPage').then(m => ({ default: m.ManagersPage })));
const ManagerDetailPage = lazy(() => import('@/features/admin-management/pages/ManagerDetailPage').then(m => ({ default: m.ManagerDetailPage })));
const TenantsPage = lazy(() => import('@/features/tenant-management/pages/TenantsPage').then(m => ({ default: m.TenantsPage })));
const SubscriptionPlansPage = lazy(() => import('@/features/tenant-management/pages/SubscriptionPlansPage').then(m => ({ default: m.SubscriptionPlansPage })));
const SettingsPage = lazy(() => import('@/features/dashboard/pages/SettingsPage').then(m => ({ default: m.SettingsPage })));
const TaskLibraryPage = lazy(() => import('@/features/library/pages/TaskLibraryPage').then(m => ({ default: m.TaskLibraryPage })));

// Import NotFoundPage directly (small page, no need to lazy load)
import { NotFoundPage } from '@/features/dashboard/pages/NotFoundPage';

// Loading fallback component
function LoadingFallback() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
                <p className="mt-4 text-gray-600">Loading...</p>
            </div>
        </div>
    );
}

/**
 * Application Routes
 */
export function AppRouter() {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <Routes>
                {/* Entry Point */}
                <Route path="/" element={<CompanySelectionPage />} />

                {/* Global Dashboard */}
                <Route path="/global-dashboard" element={<DashboardPage />} />

                {/* Admin Management */}
                <Route path={ROUTES.ADMINS} element={<AdminsPage />} />
                <Route path={ROUTES.ADMIN_DETAIL} element={<AdminDetailPage />} />
                <Route path={ROUTES.MANAGERS} element={<ManagersPage />} />
                <Route path={ROUTES.MANAGER_DETAIL} element={<ManagerDetailPage />} />

                {/* Projects */}
                <Route path={ROUTES.PROJECTS} element={<ProjectsPage />} />
                <Route path={ROUTES.PROJECT_DETAIL} element={<ProjectDetailPage />} />

                {/* Companies */}
                <Route path={ROUTES.COMPANIES} element={<CompaniesPage />} />
                <Route path={ROUTES.COMPANY_DETAIL} element={<CompanyDetailPage />} />

                {/* Approvals */}
                <Route path={ROUTES.APPROVALS} element={<ApprovalDashboardPage />} />

                {/* Workforce */}
                <Route path={ROUTES.WORKFORCE} element={<WorkforcePage />} />
                <Route path={ROUTES.WORKER_DETAIL} element={<WorkerDetailPage />} />

                {/* Time Tracking */}
                <Route path={ROUTES.TIME_TRACKING} element={<TimeTrackingPage />} />
                <Route path={ROUTES.ATTENDANCE} element={<AttendancePage />} />
                <Route path={ROUTES.TIME_ADJUSTMENTS} element={<TimeAdjustmentRequestsPage />} />

                {/* Payroll */}
                <Route path={ROUTES.PAYROLL} element={<PayrollPage />} />
                <Route path={ROUTES.PAYROLL_CONFIG} element={<PayrollConfigurationPage />} />

                {/* Geofencing */}
                <Route path={ROUTES.GEOFENCING} element={<GeofencingPage />} />

                {/* Expenses */}
                <Route path={ROUTES.EXPENSES} element={<ExpensesPage />} />

                {/* Reports */}
                <Route path={ROUTES.REPORTS} element={<ReportsPage />} />

                {/* Communication */}
                <Route path={ROUTES.CHAT} element={<ChatPage />} />

                {/* Tenant Management */}
                <Route path={ROUTES.TENANTS} element={<TenantsPage />} />
                <Route path={ROUTES.SUBSCRIPTION_PLANS} element={<SubscriptionPlansPage />} />

                {/* Library */}
                <Route path={ROUTES.TASK_LIBRARY} element={<TaskLibraryPage />} />

                {/* Settings */}
                <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />

                {/* 404 - Must be last */}
                <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
}
