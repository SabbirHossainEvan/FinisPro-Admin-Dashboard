import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Calendar, Building2, Share2, Edit, FileBarChart } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Tabs } from '../components/ui/Tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { ProjectTimeline } from '../components/projects/ProjectTimeline';
import { ProjectBudget } from '../components/projects/ProjectBudget';
import { ProjectTeam } from '../components/projects/ProjectTeam';
import { ProjectDocuments } from '../components/projects/ProjectDocuments';
import { ProjectActivity } from '../components/projects/ProjectActivity';
import { ProjectStructure } from '../components/projects/ProjectStructure';
import { ProjectTasks } from '../components/projects/ProjectTasks';
import { PublicLinkModal } from '../components/layout/PublicLinkModal';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { StatCard } from '../components/dashboard/StatCard';
import { DollarSign, Users, CheckSquare } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

export function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProject } = useProjects();
  const [activeTab, setActiveTab] = useState('overview');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const project = id ? getProject(id) : undefined;

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <h2 className="text-2xl font-bold text-gray-900">Project not found</h2>
        <Button className="mt-4" onClick={() => navigate('/projects')}>
          Back to Projects
        </Button>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'structure', label: 'Floors & Rooms', count: 12 },
    { id: 'tasks', label: 'Tasks library', count: 24 },
    { id: 'timeline', label: 'Timeline' },
    { id: 'budget', label: 'Budget' },
    { id: 'team', label: 'Team', count: 12 },
    { id: 'documents', label: 'Documents', count: 45 },
    { id: 'activity', label: 'Activity' }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="space-y-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors">
          <ChevronLeft className="h-4 w-4" />
          Go Back
        </button>

        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {project.name}
              </h1>
              <Badge variant="default" className="px-3 py-1 rounded-full font-bold uppercase tracking-wider text-[10px]">
                {project.status}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-[#1D4F6D]" />
                {project.companyName}
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#1D4F6D]" />
                {project.startDate} - {project.endDate || 'Ongoing'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              className="gap-2 h-11 px-5 border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all font-bold"
              onClick={() => setIsShareModalOpen(true)}
            >
              <Share2 className="h-4 w-4" />
              Share Link
            </Button>
            <Button
              variant="outline"
              className="gap-2 h-11 px-5 border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all font-bold"
              onClick={() => setIsEditModalOpen(true)}
            >
              <Edit className="h-4 w-4" />
              Edit Project
            </Button>
            <Button className="gap-2 h-11 px-6 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 transition-all hover:scale-[1.02] font-bold">
              <FileBarChart className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Content */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[500px]">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left Column */}
            <div className="space-y-8 lg:col-span-2">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard title="Budget Used" value={65} trend={-2.4} icon={DollarSign} color="text-blue-600" bgGradient="bg-gradient-to-br from-blue-50/50 to-transparent" />
                <StatCard title="Tasks Done" value={42} trend={12.5} icon={CheckSquare} color="text-green-600" bgGradient="bg-gradient-to-br from-green-50/50 to-transparent" />
                <StatCard title="Team Load" value={88} trend={5.2} icon={Users} color="text-primary" bgGradient="bg-gradient-to-br from-blue-50/50 to-transparent" />
              </div>
              <ProjectTimeline />
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-gray-50/50 border-b border-gray-50">
                  <CardTitle className="text-lg font-bold text-gray-900">Project Details</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Description</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Manager</h4>
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">SC</div>
                        <span className="text-sm font-bold text-gray-900">Sarah Connor</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Priority</h4>
                      <Badge variant="destructive" className="font-bold">High</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <ActivityFeed />
            </div>
          </div>
        )}

        {activeTab === 'timeline' && <ProjectTimeline />}
        {activeTab === 'structure' && <ProjectStructure />}
        {activeTab === 'tasks' && <ProjectTasks />}
        {activeTab === 'budget' && <ProjectBudget />}
        {activeTab === 'team' && <ProjectTeam />}
        {activeTab === 'documents' && <ProjectDocuments />}
        {activeTab === 'activity' && <ProjectActivity />}
      </div>

      <PublicLinkModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        targetName={project.name}
        existingLink={project.publicLink}
      />
    </div>
  );
}