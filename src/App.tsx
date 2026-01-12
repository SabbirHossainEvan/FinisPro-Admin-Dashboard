import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { ProjectProvider } from './context/ProjectContext';
import { CompanyProvider } from './context/CompanyContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { SuperAdminDashboard } from './pages/SuperAdminDashboard';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CompanyDetailPage } from './pages/CompanyDetailPage';
import { WorkforcePage } from './pages/WorkforcePage';
import { WorkerDetailPage } from './pages/WorkerDetailPage';
import { SettingsPage } from './pages/SettingsPage';
import { NotFoundPage } from './pages/NotFoundPage';

// New Module Imports
import { AdminsPage } from './pages/AdminsPage';
import { AdminDetailPage } from './pages/AdminDetailPage';
import { ManagersPage } from './pages/ManagersPage';
import { TimeTrackingPage } from './pages/TimeTrackingPage';
import { AttendancePage } from './pages/AttendancePage';
import { TimeAdjustmentRequestsPage } from './pages/TimeAdjustmentRequestsPage';
import { PayrollPage } from './pages/PayrollPage';
import { PayrollConfigurationPage } from './pages/PayrollConfigurationPage';
import { GeofencingPage } from './pages/GeofencingPage';
import { ExpensesPage } from './pages/ExpensesPage';
import { ChatPage } from './pages/ChatPage';
import { TenantsPage } from './pages/TenantsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SubscriptionPlansPage } from './pages/SubscriptionPlansPage';

export function App() {
  return <ProjectProvider>
    <CompanyProvider>
      <Router>
        <DashboardLayout>
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<SuperAdminDashboard />} />

              {/* Admin Management Module */}
              <Route path="/admins" element={<AdminsPage />} />
              <Route path="/admins/:id" element={<AdminDetailPage />} />

              {/* Manager Management Module */}
              <Route path="/managers" element={<ManagersPage />} />

              {/* Projects Module */}
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetailPage />} />

              {/* Companies Module */}
              <Route path="/companies" element={<CompaniesPage />} />
              <Route path="/companies/:id" element={<CompanyDetailPage />} />

              {/* Workforce Module */}
              <Route path="/workforce" element={<WorkforcePage />} />
              <Route path="/workforce/:id" element={<WorkerDetailPage />} />

              {/* Time Tracking Module */}
              <Route path="/time-tracking" element={<TimeTrackingPage />} />
              <Route path="/time-tracking/attendance" element={<AttendancePage />} />
              <Route path="/time-tracking/adjustments" element={<TimeAdjustmentRequestsPage />} />

              {/* Payroll Module */}
              <Route path="/payroll" element={<PayrollPage />} />
              <Route path="/payroll/configuration" element={<PayrollConfigurationPage />} />

              {/* Geofencing Module */}
              <Route path="/geofencing" element={<GeofencingPage />} />

              {/* Expenses Module */}
              <Route path="/expenses" element={<ExpensesPage />} />

              {/* Reports Module */}
              <Route path="/reports" element={<ReportsPage />} />

              {/* Communication Module */}
              <Route path="/chat" element={<ChatPage />} />

              {/* SaaS/Tenant Management */}
              <Route path="/tenants" element={<TenantsPage />} />
              <Route path="/subscription-plans" element={<SubscriptionPlansPage />} />

              {/* Settings & Help */}
              <Route path="/settings" element={<SettingsPage />} />

              {/* 404 - Must be last */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </ErrorBoundary>
        </DashboardLayout>
      </Router>
    </CompanyProvider>
  </ProjectProvider>;
}