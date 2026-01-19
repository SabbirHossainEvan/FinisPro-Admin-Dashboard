import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Calendar, Building2, Share2, Edit, FileBarChart, DollarSign, Users, CheckSquare, Home, Layout, Layers, Box, MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Badge } from '@/shared/components/ui/Badge';
import { Tabs } from '@/shared/components/ui/Tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { Modal } from '@/shared/components/ui/Modal';
import { ProjectTeam } from '../components/ProjectTeam';
import { ProjectDocuments } from '../components/ProjectDocuments';
import { ProjectStructure } from '../components/ProjectStructure';
import { ProjectApprovals } from '../components/ProjectApprovals';
import { ProjectReportView } from '../components/ProjectReportView';
import { FinancialAnalysisChart } from '../components/FinancialAnalysisChart';
import { PublicLinkModal } from '@/shared/components/layout/PublicLinkModal';
import { CreateProjectModal } from '../components/CreateProjectModal';

import { StatCard } from '@/features/dashboard/components/StatCard';
import { useProjects } from '../hooks';

export function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects } = useProjects();
  const [activeTab, setActiveTab] = useState('overview');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);


  const project = projects.find(p => p.id === id);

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
    { id: 'scope_structure', label: 'Scope & Structure' },
    { id: 'approvals', label: 'Approvals', count: 3, alert: true },
    { id: 'team', label: 'Team', count: 12 },
    { id: 'documents', label: 'Documents', count: 45 }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <button onClick={() => navigate(`/companies/${project.companyId}`)} className="hover:text-blue-600 flex items-center gap-1 transition-colors">
            <ChevronLeft className="h-4 w-4" />
            Back to Company
          </button>
          <span>/</span>
          <span onClick={() => navigate('/companies')} className="hover:text-blue-600 cursor-pointer transition-colors">Companies</span>
          <span>/</span>
          <span onClick={() => navigate(`/companies/${project.companyId}`)} className="hover:text-blue-600 cursor-pointer transition-colors">{project.companyName}</span>
          <span>/</span>
          <span className="text-gray-900 font-medium">{project.name}</span>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {project.name}
              </h1>
              <Badge variant="default" className="px-3 py-1 rounded-full font-bold uppercase tracking-wider text-[10px]">
                {project.status}
              </Badge>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-xs font-bold text-gray-700 uppercase tracking-wide border border-gray-200">
                {project.type === 'house' ? <Home className="h-3.5 w-3.5 text-purple-600" /> : <Layout className="h-3.5 w-3.5 text-blue-600" />}
                {project.type === 'house' ? 'House' : 'Apartment'}
              </div>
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
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#1D4F6D]" />
                123 Construction Blvd, Toronto, ON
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
            <Button
              className="gap-2 h-11 px-6 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 transition-all hover:scale-[1.02] font-bold"
              onClick={() => setIsExportModalOpen(true)}
            >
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
          <div className="space-y-8">
            {/* Top Stats Row */}
            <div className={`grid grid-cols-1 gap-4 ${project.hasBudget ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {project.hasBudget && (
                <StatCard title="Budget Used" value={65} trend={-2.4} icon={DollarSign} color="text-blue-600" bgGradient="bg-gradient-to-br from-blue-50/50 to-transparent" />
              )}
              <StatCard title="Tasks Done" value={42} trend={12.5} icon={CheckSquare} color="text-green-600" bgGradient="bg-gradient-to-br from-green-50/50 to-transparent" />
              <StatCard title="Team Load" value={88} trend={5.2} icon={Users} color="text-primary" bgGradient="bg-gradient-to-br from-blue-50/50 to-transparent" />
            </div>

            {/* Main Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Project Parts & Financials */}
              <div className="lg:col-span-2 space-y-8">
                {/* 1. Project Analysis (Structure) */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Layers className="h-5 w-5 text-gray-500" />
                    Project Analysis
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.floors.map((floor) => (
                      <Card key={floor.id} className="hover:border-blue-200 transition-all cursor-pointer group" onClick={() => setActiveTab('scope_structure')}>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-700 font-bold text-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                              {floor.number}
                            </div>
                            <Badge variant="secondary" className="bg-gray-100 text-gray-600 font-bold">
                              {floor.tasks?.length || 0} Tasks
                            </Badge>
                          </div>
                          <CardTitle className="text-base font-bold text-gray-900 mt-2">
                            {floor.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <div className="flex items-center gap-1.5">
                              <Box className="h-4 w-4" />
                              <span>{floor.rooms.length} Units</span>
                            </div>
                            {/* Simple Progress Bar Mock */}
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 rounded-full" style={{ width: '45%' }}></div>
                              </div>
                              <span className="text-xs font-bold text-green-600">45%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                    {project.floors.length === 0 && (
                      <div className="col-span-full border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-400">
                        No structural parts defined yet.
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Financial Analysis (Graph) */}
                {project.hasBudget ? (
                  <FinancialAnalysisChart />
                ) : (
                  <Card className="border-dashed border-2 border-gray-100 bg-gray-50/30 p-8 flex flex-col items-center justify-center text-center">
                    <div className="h-12 w-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400 mb-4">
                      <DollarSign className="h-6 w-6" />
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 mb-1">No Budget Defined</h4>
                    <p className="text-xs text-gray-500 max-w-[280px]">
                      This project is operating without a linked budget. Financial analysis and tracking are disabled.
                    </p>
                  </Card>
                )}
              </div>

              {/* Right Column: Detailed Info */}
              <div className="space-y-8">
                {/* Project Details Card */}
                <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
                  <CardHeader className="bg-gray-50/50 border-b border-gray-50">
                    <CardTitle className="text-lg font-bold text-gray-900">Project Details</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Description</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>
                    </div>
                    <div className="pt-6 border-t border-gray-100">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Client Information</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-xs">
                            JD
                          </div>
                          <div>
                            <p className="text-sm font-bold text-gray-900">John Doe (Developer)</p>
                            <p className="text-xs text-gray-500">Primary Contact</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone className="h-3.5 w-3.5" /> (416) 555-0123
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail className="h-3.5 w-3.5" /> john.doe@example.com
                        </div>
                      </div>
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
              </div>
            </div>
          </div >
        )
        }

        {activeTab === 'scope_structure' && <ProjectStructure projectType={project.type} initialFloors={project.floors} />}

        {activeTab === 'approvals' && <ProjectApprovals />}

        {activeTab === 'team' && <ProjectTeam />}
        {activeTab === 'documents' && <ProjectDocuments />}
      </div >


      <PublicLinkModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        targetName={project.name}
        existingLink={project.publicLink}
      />

      <CreateProjectModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        project={project}
        onEditProject={(updatedProject: any) => {
          console.log("Updated Project:", updatedProject);
          // In a real app, calls updateProject(updatedProject);
          setIsEditModalOpen(false);
        }}
      />

      {/* Export Preview Modal */}
      <Modal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        title="Project Report Preview"
        maxWidth="5xl"
      >
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-blue-50 p-4 rounded-2xl border border-blue-100">
            <p className="text-sm text-blue-800 font-medium">
              This preview shows exactly how your data will be exported in table format.
            </p>
            <Button onClick={() => window.print()} className="bg-blue-600 hover:bg-blue-700 font-bold">
              Print to PDF
            </Button>
          </div>
          <div className="max-h-[70vh] overflow-y-auto">
            <ProjectReportView project={project} />
          </div>
        </div>
      </Modal>
    </div >
  );
}