import { useState } from 'react';
import { LayoutGrid, Table2 } from 'lucide-react';
import { ProjectStats } from '../components/projects/ProjectStats';
import { ProjectFilters } from '../components/projects/ProjectFilters';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectTable } from '../components/projects/ProjectTable';
import { ProjectsHeader } from '../components/projects/ProjectsHeader';
import { CreateProjectModal } from '../components/projects/CreateProjectModal';
import { Project } from '../lib/types';
import { useProjects } from '../context/ProjectContext';

export function ProjectsPage() {
  const { projects, addProject } = useProjects();
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all/active/completed/delayed
  const [timeFilter, setTimeFilter] = useState('monthly'); // daily/weekly/monthly/yearly/custom

  const [customDateRange, setCustomDateRange] = useState<{ start: Date; end: Date } | null>(null);

  // Filter projects based on search and filters
  const filteredProjects = projects.filter(project => {
    const matchesSearch = searchQuery === '' ||
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.address.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' ||
      (statusFilter === 'active' && (project.status === 'planning' || project.status === 'active')) ||
      (statusFilter === 'completed' && project.status === 'completed') ||
      (statusFilter === 'delayed' && project.status === 'delayed' as any);

    // Time filter
    let matchesTime = true;
    const projectDate = new Date(project.startDate);
    const now = new Date();

    // Calculate the filter range
    let filterStart: Date | null = null;
    let filterEnd: Date | null = null;

    const today = new Date(now.setHours(0, 0, 0, 0));

    switch (timeFilter) {
      case 'daily': // Today
        filterStart = today;
        filterEnd = new Date(today);
        filterEnd.setHours(23, 59, 59, 999);
        break;
      case 'weekly': // This week
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());
        startOfWeek.setHours(0, 0, 0, 0);
        filterStart = startOfWeek;

        const endOfWeek = new Date(today);
        endOfWeek.setDate(today.getDate() + (6 - today.getDay()));
        endOfWeek.setHours(23, 59, 59, 999);
        filterEnd = endOfWeek;
        break;
      case 'monthly': // This month
        filterStart = new Date(today.getFullYear(), today.getMonth(), 1);
        filterEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999);
        break;
      case 'yearly': // This year
        filterStart = new Date(today.getFullYear(), 0, 1);
        filterEnd = new Date(today.getFullYear(), 11, 31, 23, 59, 59, 999);
        break;
      case 'custom':
        if (customDateRange) {
          filterStart = customDateRange.start;
          filterStart.setHours(0, 0, 0, 0);
          filterEnd = customDateRange.end;
          filterEnd.setHours(23, 59, 59, 999);
        }
        break;
    }

    // Check overlap: Project Start <= Filter End AND (Project End >= Filter Start OR No Project End)
    if (filterStart && filterEnd) {
      const projectStart = new Date(project.startDate);
      const projectEnd = project.endDate ? new Date(project.endDate) : null;

      matchesTime = projectStart <= filterEnd &&
        (!projectEnd || projectEnd >= filterStart);
    }

    return matchesSearch && matchesStatus && matchesTime;
  });

  const handleCreateProject = (newProject: Partial<Project>) => {
    const project: Project = {
      id: `proj-${Date.now()}`,
      name: newProject.name || '',
      companyId: newProject.companyId || '',
      companyName: newProject.companyName || '',
      type: (newProject.type as 'apartment_building' | 'house') || 'apartment_building',
      description: newProject.description || '',
      status: 'planning',
      startDate: newProject.startDate || new Date().toISOString(),
      endDate: newProject.endDate,
      budget: newProject.budget || 0,
      address: newProject.address || '',
      floors: [],
      progress: 0,
      createdAt: new Date().toISOString()
    };

    addProject(project);
    setIsCreateModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header with Dashboard-style Filter */}
      <ProjectsHeader
        onFilterChange={(filter) => {
          setTimeFilter(filter);
          if (filter !== 'custom') {
            setCustomDateRange(null);
          }
        }}
        onCustomDateChange={(start, end) => {
          setCustomDateRange({ start, end });
          setTimeFilter('custom');
        }}
        onCreateProject={() => setIsCreateModalOpen(true)}
      />

      {/* Stats - Now Dynamic */}
      <ProjectStats projects={filteredProjects} />

      {/* Filters & Controls */}
      <ProjectFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
      >
        <div className="flex items-center gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1">
          <button
            onClick={() => setView('grid')}
            className={`rounded-lg px-3 py-2 text-sm font-bold transition-all flex items-center gap-2 ${view === 'grid' ? 'bg-white text-[#1D4F6D] shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden sm:inline">Grid</span>
          </button>
          <button
            onClick={() => setView('table')}
            className={`rounded-lg px-3 py-2 text-sm font-bold transition-all flex items-center gap-2 ${view === 'table' ? 'bg-white text-[#1D4F6D] shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <Table2 className="h-4 w-4" />
            <span className="hidden sm:inline">List</span>
          </button>
        </div>
      </ProjectFilters>

      {/* Content */}
      {view === 'grid' ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          {filteredProjects.length === 0 && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-400 font-bold">No projects found matching your criteria</p>
            </div>
          )}
        </div>
      ) : (
        <ProjectTable data={filteredProjects} />
      )}

      {/* Modals */}
      <CreateProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateProject={handleCreateProject}
      />
    </div>
  );
}