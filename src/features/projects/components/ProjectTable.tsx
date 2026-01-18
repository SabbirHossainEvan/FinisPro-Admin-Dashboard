import type React from 'react';
import { useNavigate } from 'react-router-dom';
import { MoreHorizontal } from 'lucide-react';
import { Table, Column } from '@/shared/components/ui/Table';
import { Badge } from '@/shared/components/ui/Badge';
import { Progress } from '@/shared/components/ui/Progress';
import { Button } from '@/shared/components/ui/Button';
import type { Project } from '@/shared/types';
import { formatCurrency } from '@/lib/utils';
// import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar'; 

interface ProjectTableProps {
  data: Project[];
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalResults: number;
    onPageChange: (page: number) => void;
  };
}
export function ProjectTable({
  data,
  pagination
}: ProjectTableProps) {
  const navigate = useNavigate();
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'active':
        return 'default';
      case 'planning':
        return 'info';
      case 'on_hold':
      case 'delayed':
        return 'warning';
      default:
        return 'secondary';
    }
  };
  const columns: Column<Project>[] = [{
    key: 'name',
    header: 'Project Name',
    render: (project) => (
      <div>
        <p className="font-medium text-gray-900">{project.name}</p>
        <p className="text-xs text-gray-500">{project.companyName}</p>
      </div>
    )
  }, {
    key: 'status',
    header: 'Status',
    render: (project) => <Badge variant={getStatusColor(project.status)} className="capitalize">{project.status.replace('_', ' ')}</Badge>
  }, {
    key: 'progress',
    header: 'Progress',
    render: (project) => (
      <div className="w-32 space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">{project.progress}%</span>
        </div>
        <Progress value={project.progress} className="h-1.5" />
      </div>
    )
  }, {
    key: 'budget',
    header: 'Budget',
    render: (project) => <span className="font-medium text-gray-900">{formatCurrency(project.budget)}</span>
  },
  {
    key: 'endDate',
    header: 'Deadline',
    render: (project) => <span className="text-sm text-gray-600">{project.endDate || 'N/A'}</span>
  }, {
    key: 'actions',
    header: '',
    render: () => (
      <Button variant="ghost" size="icon" className="text-gray-400">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    )
  }];
  return <Table data={data} columns={columns} onRowClick={project => navigate(`/projects/${project.id}`)} />;
}