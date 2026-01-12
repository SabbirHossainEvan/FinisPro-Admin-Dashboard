import React, { useState } from 'react';
import { SafetyStats } from '../components/safety/SafetyStats';
import { IncidentTable } from '../components/safety/IncidentTable';
import { ComplianceTracker } from '../components/safety/ComplianceTracker';
import { CertificationsList } from '../components/safety/CertificationsList';
import { ReportIncidentModal } from '../components/safety/ReportIncidentModal';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/PageHeader';
import { Input } from '../components/ui/Input';
import { Search, Filter, Plus, Shield } from 'lucide-react';
export function SafetyPage() {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  return <div className="space-y-8">
    {/* Header */}
    <PageHeader
      title="Safety & Compliance"
      description="Monitor incidents, compliance, and safety metrics"
      icon={Shield}
    >
      <div className="flex items-center gap-3">
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
        <Button onClick={() => setIsReportModalOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Report Incident
        </Button>
      </div>
    </PageHeader>

    {/* Stats */}
    <SafetyStats />

    {/* Main Content Grid */}
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Left Column: Incidents (2/3 width) */}
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Incidents
            </h2>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input placeholder="Search incidents..." className="pl-10 h-9" />
            </div>
          </div>
          <div className="p-0">
            <IncidentTable />
          </div>
        </div>
      </div>

      {/* Right Column: Compliance & Certs (1/3 width) */}
      <div className="space-y-6">
        <ComplianceTracker />
        <CertificationsList />
      </div>
    </div>

    <ReportIncidentModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} />
  </div>;
}