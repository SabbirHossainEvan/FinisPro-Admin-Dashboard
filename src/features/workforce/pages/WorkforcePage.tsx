import { useState, useMemo } from 'react';
import { Plus, Users } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import {
  WorkerStats,
  WorkerFilters,
  WorkerTable,
  AddWorkerModal
} from '../components';
import { mockWorkers } from '@/services/mock/mockData';
import { Badge } from '@/shared/components/ui/Badge';
import { SEO } from '@/shared/components/seo/SEO';

import { DateRangeFilter } from '@/features/dashboard/components/DateRangeFilter';

export function WorkforcePage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('yearly');
  const [customDateRange, setCustomDateRange] = useState<{ start: Date; end: Date } | null>(null);

  const filteredWorkers = useMemo(() => {
    return mockWorkers.filter(worker => {
      const matchesSearch =
        worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        worker.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        worker.role.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesRole = roleFilter === 'all' || worker.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || worker.status === statusFilter;
      const matchesProject = projectFilter === 'all' || worker.assignedProject === projectFilter;

      let matchesTime = true;
      const workerDate = new Date(worker.createdAt);
      const now = new Date();

      if (customDateRange) {
        matchesTime = workerDate >= customDateRange.start && workerDate <= customDateRange.end;
      } else {
        switch (timeFilter) {
          case 'daily':
            matchesTime = workerDate.getDate() === now.getDate() &&
              workerDate.getMonth() === now.getMonth() &&
              workerDate.getFullYear() === now.getFullYear();
            break;
          case 'weekly':
            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            matchesTime = workerDate >= weekAgo;
            break;
          case 'monthly':
            const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
            matchesTime = workerDate >= monthAgo;
            break;
          case 'yearly':
            const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
            matchesTime = workerDate >= yearAgo;
            break;
        }
      }

      return matchesSearch && matchesRole && matchesStatus && matchesProject && matchesTime;
    });
  }, [searchQuery, roleFilter, statusFilter, projectFilter, timeFilter, customDateRange]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setRoleFilter('all');
    setStatusFilter('all');
    setProjectFilter('all');
  };

  return (
    <div className="space-y-8 pb-8">
      <SEO title="Workforce Management" description="Monitor and manage your construction team, roles, and project assignments." />
      {/* Header */}
      <PageHeader
        title="Workforce"
        description="Manage your team of professionals, their roles and assignments"
        icon={Users}
      >
        <DateRangeFilter
          onFilterChange={setTimeFilter}
          onCustomDateChange={(start, end) => setCustomDateRange({ start, end })}
        />
        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="gap-2 h-10 px-4 bg-[#1D4F6D] hover:bg-[#163a50] text-white shadow-lg transition-all hover:scale-[1.02] font-bold rounded-xl"
        >
          <Plus className="h-5 w-5" />
          Add New Worker
        </Button>
      </PageHeader>

      {/* Stats */}
      <WorkerStats />

      {/* Filters */}
      <WorkerFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        roleFilter={roleFilter}
        onRoleChange={setRoleFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        projectFilter={projectFilter}
        onProjectChange={setProjectFilter}
        onClear={handleClearFilters}
      />

      {/* Results Header */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-gray-900">Worker Registry</h2>
          <Badge variant="secondary" className="font-bold">
            {filteredWorkers.length} total
          </Badge>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <WorkerTable data={filteredWorkers} />
      </div>

      {/* Modals */}
      <AddWorkerModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}