/**
 * Application Router
 * 
 * Centralized routing configuration with lazy loading for better performance.
 * All routes import from feature modules, not old src/pages structure.
 */

import { lazy, Suspense } from 'react';
import { Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useAppSelector } from '@/store/hooks';

// Lazy load feature pages for code splitting
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage').then(m => ({ default: m.SuperAdminDashboard })));
const SignInPage = lazy(() => import('@/features/auth/pages/SignInPage').then(m => ({ default: m.SignInPage })));
const SignUpPage = lazy(() => import('@/features/auth/pages/SignUpPage').then(m => ({ default: m.SignUpPage })));
const ForgotPasswordPage = lazy(() => import('@/features/auth/pages/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage })));
const OtpVerificationPage = lazy(() => import('@/features/auth/pages/OtpVerificationPage').then(m => ({ default: m.OtpVerificationPage })));
const ResetPasswordPage = lazy(() => import('@/features/auth/pages/ResetPasswordPage').then(m => ({ default: m.ResetPasswordPage })));
const ProjectsPage = lazy(() => import('@/features/projects/pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('@/features/projects/pages/ProjectDetailPage').then(m => ({ default: m.ProjectDetailPage })));
const CompaniesPage = lazy(() => import('@/features/companies/pages/CompaniesPage').then(m => ({ default: m.CompaniesPage })));
const CompanyDetailPage = lazy(() => import('@/features/companies/pages/CompanyDetailPage').then(m => ({ default: m.CompanyDetailPage })));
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
const InventoryPage = lazy(() => import('@/features/inventory/pages/InventoryPage').then(m => ({ default: m.InventoryPage })));
const AdminsPage = lazy(() => import('@/features/admin-management/pages/AdminsPage').then(m => ({ default: m.AdminsPage })));
const AdminDetailPage = lazy(() => import('@/features/admin-management/pages/AdminDetailPage').then(m => ({ default: m.AdminDetailPage })));
const ManagersPage = lazy(() => import('@/features/admin-management/pages/ManagersPage').then(m => ({ default: m.ManagersPage })));
const ManagerDetailPage = lazy(() => import('@/features/admin-management/pages/ManagerDetailPage').then(m => ({ default: m.ManagerDetailPage })));
const TenantsPage = lazy(() => import('@/features/tenant-management/pages/TenantsPage').then(m => ({ default: m.TenantsPage })));
const SubscriptionPlansPage = lazy(() => import('@/features/tenant-management/pages/SubscriptionPlansPage').then(m => ({ default: m.SubscriptionPlansPage })));
const SettingsPage = lazy(() => import('@/features/dashboard/pages/SettingsPage').then(m => ({ default: m.SettingsPage })));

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

function ProtectedRoute({ children }: { children: JSX.Element }) {
    const location = useLocation();
    const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.SIGN_IN} replace state={{ from: location.pathname }} />;
    }

    return children;
}

function GuestRoute({ children }: { children: JSX.Element }) {
    const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

    if (isAuthenticated) {
        return <Navigate to={ROUTES.HOME} replace />;
    }

    return children;
}

/**
 * Application Routes
 */
export function AppRouter() {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <Routes>
                {/* Entry Point */}
                <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

                {/* Auth */}
                <Route path={ROUTES.SIGN_IN} element={<GuestRoute><SignInPage /></GuestRoute>} />
                <Route path={ROUTES.SIGN_UP} element={<GuestRoute><SignUpPage /></GuestRoute>} />
                <Route path={ROUTES.FORGOT_PASSWORD} element={<GuestRoute><ForgotPasswordPage /></GuestRoute>} />
                <Route path={ROUTES.OTP_VERIFICATION} element={<GuestRoute><OtpVerificationPage /></GuestRoute>} />
                <Route path={ROUTES.RESET_PASSWORD} element={<GuestRoute><ResetPasswordPage /></GuestRoute>} />

                {/* Global Dashboard Alias */}
                <Route path="/global-dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

                {/* Admin Management */}
                <Route path={ROUTES.ADMINS} element={<ProtectedRoute><AdminsPage /></ProtectedRoute>} />
                <Route path={ROUTES.ADMIN_DETAIL} element={<ProtectedRoute><AdminDetailPage /></ProtectedRoute>} />
                <Route path={ROUTES.MANAGERS} element={<ProtectedRoute><ManagersPage /></ProtectedRoute>} />
                <Route path={ROUTES.MANAGER_DETAIL} element={<ProtectedRoute><ManagerDetailPage /></ProtectedRoute>} />

                {/* Projects */}
                <Route path={ROUTES.PROJECTS} element={<ProtectedRoute><ProjectsPage /></ProtectedRoute>} />
                <Route path={ROUTES.PROJECT_DETAIL} element={<ProtectedRoute><ProjectDetailPage /></ProtectedRoute>} />

                {/* Companies */}
                <Route path={ROUTES.COMPANIES} element={<ProtectedRoute><CompaniesPage /></ProtectedRoute>} />
                <Route path={ROUTES.COMPANY_DETAIL} element={<ProtectedRoute><CompanyDetailPage /></ProtectedRoute>} />

                {/* Workforce */}
                <Route path={ROUTES.WORKFORCE} element={<ProtectedRoute><WorkforcePage /></ProtectedRoute>} />
                <Route path={ROUTES.WORKER_DETAIL} element={<ProtectedRoute><WorkerDetailPage /></ProtectedRoute>} />

                {/* Time Tracking */}
                <Route path={ROUTES.TIME_TRACKING} element={<ProtectedRoute><TimeTrackingPage /></ProtectedRoute>} />
                <Route path={ROUTES.ATTENDANCE} element={<ProtectedRoute><AttendancePage /></ProtectedRoute>} />
                <Route path={ROUTES.TIME_ADJUSTMENTS} element={<ProtectedRoute><TimeAdjustmentRequestsPage /></ProtectedRoute>} />

                {/* Payroll */}
                <Route path={ROUTES.PAYROLL} element={<ProtectedRoute><PayrollPage /></ProtectedRoute>} />
                <Route path={ROUTES.PAYROLL_CONFIG} element={<ProtectedRoute><PayrollConfigurationPage /></ProtectedRoute>} />

                {/* Geofencing */}
                <Route path={ROUTES.GEOFENCING} element={<ProtectedRoute><GeofencingPage /></ProtectedRoute>} />

                {/* Expenses */}
                <Route path={ROUTES.EXPENSES} element={<ProtectedRoute><ExpensesPage /></ProtectedRoute>} />

                {/* Reports */}
                <Route path={ROUTES.REPORTS} element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />

                {/* Communication */}
                <Route path={ROUTES.CHAT} element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />

                {/* Inventory */}
                <Route path={ROUTES.INVENTORY} element={<ProtectedRoute><InventoryPage /></ProtectedRoute>} />

                {/* Tenant Management */}
                <Route path={ROUTES.TENANTS} element={<ProtectedRoute><TenantsPage /></ProtectedRoute>} />
                <Route path={ROUTES.SUBSCRIPTION_PLANS} element={<ProtectedRoute><SubscriptionPlansPage /></ProtectedRoute>} />

                {/* Settings */}
                <Route path={ROUTES.SETTINGS} element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />

                {/* 404 - Must be last */}
                <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
            </Routes>
        </Suspense>
    );
}
