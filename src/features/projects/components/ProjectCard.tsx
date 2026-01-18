import { useNavigate } from 'react-router-dom';
import { Calendar, MoreHorizontal, Building2 } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { Progress } from '@/shared/components/ui/Progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar';
import { Button } from '@/shared/components/ui/Button';
import type { Project } from '@/shared/types';

interface ProjectCardProps {
  project: Project;
}
export function ProjectCard({
  project
}: ProjectCardProps) {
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
  return <Card className="group cursor-pointer transition-all hover:shadow-md hover:border-blue-200" onClick={() => navigate(`/projects/${project.id}`)}>
    <CardHeader className="flex flex-row items-start justify-between pb-4">
      <div className="space-y-1">
        <Badge variant={getStatusColor(project.status)} className="mb-2">
          {project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('_', ' ')}
        </Badge>
        <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">
          {project.name}
        </h3>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Building2 className="h-3 w-3" />
          {project.companyName}
        </div>
      </div>
      <Button variant="ghost" size="icon" className="-mr-2 -mt-2 text-gray-400">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    </CardHeader>

    <CardContent>
      <div className="space-y-4">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Progress</span>
            <span className="font-medium text-gray-900">
              {project.progress}%
            </span>
          </div>
          <Progress value={project.progress} className="h-2" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 py-2">
          <div>
            <p className="text-xs text-gray-500">Budget</p>
            <p className="font-semibold text-gray-900">{project.budget}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Deadline</p>
            <p className="font-semibold text-gray-900">{project.endDate}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex -space-x-2">
            {(project.team || []).slice(0, 3).map((member, i) => <Avatar key={i} className="h-8 w-8 border-2 border-white">
              <AvatarImage src={member.image} />
              <AvatarFallback>{member.name[0]}</AvatarFallback>
            </Avatar>)}
            {(project.team || []).length > 3 && <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gray-100 text-xs font-medium text-gray-600">
              +{(project.team || []).length - 3}
            </div>}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Calendar className="h-3 w-3" />
            <span>{project.startDate}</span>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>;
}