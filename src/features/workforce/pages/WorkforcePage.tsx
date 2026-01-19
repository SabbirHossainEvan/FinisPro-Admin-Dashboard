import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, Briefcase, ExternalLink } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import {
  WorkerStats,
  WorkerFilters,
  WorkerTable,
  AddWorkerModal
} from '../components';
import { mockWorkers, mockManagers } from '@/services/mock/mockData';
import { Badge } from '@/shared/components/ui/Badge';
import { SEO } from '@/shared/components/seo/SEO';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar';

import { DateRangeFilter } from '@/features/dashboard/components/DateRangeFilter';

export function WorkforcePage() {
  const navigate = useNavigate();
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
          <h2 className="text-lg font-bold text-gray-900">Team Hierarchy</h2>
          <Badge variant="secondary" className="font-bold">
            {mockManagers.length} Managers
          </Badge>
        </div>
      </div>

      {/* Grouped Content */}
      <div className="space-y-6">
        {mockManagers.map(manager => {
          const managerWorkers = filteredWorkers.filter(worker =>
            manager.assignedProjects.includes(worker.assignedProject || '') ||
            manager.assignedCompanies.includes(worker.assignedCompany || '')
          );

          if (managerWorkers.length === 0 && searchQuery) return null;

          return (
            <Card key={manager.id} className="overflow-hidden border-gray-100 shadow-sm group hover:border-blue-200 transition-all duration-300">
              <div
                className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex items-center justify-between cursor-pointer hover:bg-white transition-colors"
                onClick={() => navigate(`/managers/${manager.id}`)}
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10 border-2 border-white shadow-sm group-hover:shadow-md transition-all">
                    <AvatarImage src={manager.avatar} />
                    <AvatarFallback className="bg-purple-100 text-purple-600 font-bold">
                      {manager.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-gray-900 group-hover:text-[#1D4F6D] transition-colors flex items-center gap-2">
                      {manager.name}
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-40" />
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                      <Briefcase className="h-3 w-3" />
                      Project Manager
                      <span className="mx-1">•</span>
                      {managerWorkers.length} workers managed
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="bg-white font-bold text-[#1D4F6D] border-blue-100">
                    Manager
                  </Badge>
                </div>
              </div>
              <div className="p-0 overflow-x-auto">
                {managerWorkers.length > 0 ? (
                  <WorkerTable data={managerWorkers} />
                ) : (
                  <div className="px-6 py-8 text-center text-gray-400 text-sm italic">
                    No workers currently assigned to this manager's projects.
                  </div>
                )}
              </div>
            </Card>
          );
        })}

        {/* Workers without specific managers in the mock data (if any) */}
        {(() => {
          const unassignedWorkers = filteredWorkers.filter(worker =>
            !mockManagers.some(m =>
              m.assignedProjects.includes(worker.assignedProject || '') ||
              m.assignedCompanies.includes(worker.assignedCompany || '')
            )
          );

          if (unassignedWorkers.length === 0) return null;

          return (
            <Card className="overflow-hidden border-gray-100 shadow-sm opacity-80">
              <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100">
                <h3 className="font-bold text-gray-500 uppercase tracking-wider text-xs px-2">Unassigned Workers</h3>
              </div>
              <div className="p-0 overflow-x-auto">
                <WorkerTable data={unassignedWorkers} />
              </div>
            </Card>
          );
        })()}
      </div>

      {/* Modals */}
      <AddWorkerModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
