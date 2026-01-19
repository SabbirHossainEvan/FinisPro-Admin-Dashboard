import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCompanies } from '../hooks';
import { Building2, Globe, Mail, Phone, MapPin, Edit, ChevronLeft } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Badge } from '@/shared/components/ui/Badge';
import { Tabs } from '@/shared/components/ui/Tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { ProjectTable, CreateProjectModal } from '@/features/projects/components';
import {
  CompanyContacts,
  CompanyPerformance,
  CompanyDocuments,
  ContactCompanyModal,
  EditCompanyProfileModal
} from '../components';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { mockProjects } from '@/services/mock/mockData';
import { formatCurrency, formatDate } from '@/shared/utils';
import { PublicLinkModal } from '@/shared/components/layout/PublicLinkModal';
import { Share2 } from 'lucide-react';

const performanceData = [
  { month: 'Jan', completion: 85, budget: 92 },
  { month: 'Feb', completion: 88, budget: 95 },
  { month: 'Mar', completion: 92, budget: 90 },
  { month: 'Apr', completion: 90, budget: 94 },
  { month: 'May', completion: 95, budget: 98 },
  { month: 'Jun', completion: 94, budget: 96 }
];



export function CompanyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { companies } = useCompanies(); // Use context instead of mockData
  const [activeTab, setActiveTab] = useState('overview');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCreateProjectModalOpen, setIsCreateProjectModalOpen] = useState(false);

  const company = companies.find(c => c.id === id);
  const companyProjects = mockProjects.filter(p => p.companyId === id);

  if (!company) return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <h2 className="text-2xl font-bold text-gray-900">Company not found</h2>
      <Button className="mt-4" onClick={() => navigate('/companies')}>
        Back to Companies
      </Button>
    </div>
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <button onClick={() => navigate(-1)} className="hover:text-[#1D4F6D] flex items-center gap-1 transition-colors">
          <ChevronLeft className="h-4 w-4" />
          Go Back
        </button>
        <span>/</span>
        <span className="text-gray-900 font-medium">{company.name}</span>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <Avatar className="h-28 w-28 rounded-2xl border-4 border-white shadow-xl">
            <AvatarImage src={company.logo} />
            <AvatarFallback className="rounded-2xl text-3xl font-bold bg-blue-50 text-blue-600">
              {company.name.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-3 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {company.name}
              </h1>
              <Badge variant="success" className="px-3 py-1 rounded-full font-bold uppercase tracking-wider text-[10px]">
                {company.status || 'Active'} Partner
              </Badge>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-[#1D4F6D]" />
                {company.industry || 'Construction'}
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#1D4F6D]" />
                {company.location || 'N/A'}
              </div>
              {company.publicLink?.enabled && (
                <div className="flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-[#1D4F6D]" />
                  {new URL(company.publicLink.url).hostname}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            variant="outline"
            className="gap-2 h-12 px-6 border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-[#1D4F6D] hover:border-blue-200 transition-all font-bold"
            onClick={() => setIsShareModalOpen(true)}
          >
            <Share2 className="h-4 w-4" />
            Share Link
          </Button>
          <Button
            variant="outline"
            className="gap-2 h-12 px-6 border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-[#1D4F6D] hover:border-blue-200 transition-all font-bold"
            onClick={() => setIsContactModalOpen(true)}
          >
            <Mail className="h-4 w-4" />
            Contact Company
          </Button>
          <Button
            className="gap-2 h-12 px-8 bg-[#1D4F6D] hover:bg-[#163a50] text-white shadow-lg shadow-blue-900/10 transition-all hover:scale-[1.02] font-bold"
            onClick={() => setIsEditModalOpen(true)}
          >
            <Edit className="h-4 w-4" />
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={[
          { id: 'overview', label: 'Overview' },
          { id: 'projects', label: 'Projects', count: companyProjects.length },
          { id: 'contacts', label: 'Contacts' },
          { id: 'performance', label: 'Performance' },
          { id: 'documents', label: 'Documents' }
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Content */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-gray-50/50 border-b border-gray-50">
                  <CardTitle className="text-lg font-bold text-gray-900">About Company</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {company.description}
                  </p>
                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Annual Revenue', value: company.annualRevenue ? formatCurrency(company.annualRevenue) : '$4.5M', color: 'text-gray-900' },
                      { label: 'Total Employees', value: '150+', color: 'text-gray-900' },
                      { label: 'Projects Completed', value: '142', color: 'text-gray-900' },
                      { label: 'Safety Rating', value: '98%', color: 'text-green-600' }
                    ].map((stat, i) => (
                      <div key={i} className="p-5 bg-gray-50/80 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-md transition-all group">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{stat.label}</p>
                        <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-gray-50/50 border-b border-gray-50 flex flex-row items-center justify-between">
                  <CardTitle className="text-lg font-bold text-gray-900">Project Performance</CardTitle>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-[#1D4F6D]" />
                      <span className="text-xs font-bold text-gray-500 uppercase">Completion %</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-[#FF6B35]" />
                      <span className="text-xs font-bold text-gray-500 uppercase">Budget Adherence</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8 h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceData}>
                      <defs>
                        <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1D4F6D" stopOpacity={0.1} />
                          <stop offset="95%" stopColor="#1D4F6D" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                      <XAxis
                        dataKey="month"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#6B7280', fontWeight: 600 }}
                        dy={10}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#6B7280' }}
                      />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Area
                        type="monotone"
                        dataKey="completion"
                        stroke="#1D4F6D"
                        strokeWidth={4}
                        fillOpacity={1}
                        fill="url(#colorComp)"
                      />
                      <Area
                        type="monotone"
                        dataKey="budget"
                        stroke="#FF6B35"
                        strokeWidth={4}
                        fillOpacity={0}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-gray-50/50 border-b border-gray-50">
                  <CardTitle className="text-lg font-bold text-gray-900">Direct Contact</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  {[
                    { icon: Phone, label: 'Phone', value: company.contact.phone || '+1 (555) 123-4567' },
                    { icon: Mail, label: 'Email', value: company.contact.email || 'contact@acme.com' },
                    { icon: Globe, label: 'Website', value: company.publicLink?.url.replace('https://', '') || 'acme-construction.com' },
                    { icon: MapPin, label: 'Address', value: company.address || '123 Business St, New York, NY' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 group">
                      <div className="p-3 bg-gray-50 rounded-xl text-[#1D4F6D] group-hover:bg-[#1D4F6D] group-hover:text-white transition-all">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.label}</p>
                        <p className="text-sm font-bold text-gray-900 mt-0.5">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-gray-50/50 border-b border-gray-50">
                  <CardTitle className="text-lg font-bold text-gray-900">Active Certifications</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {[
                    { label: 'ISO 9001:2015', type: 'ISO', color: 'bg-green-100 text-green-600', expiry: 'Dec 2025' },
                    { label: 'OSHA Certified', type: 'OSHA', color: 'bg-orange-100 text-orange-600', expiry: 'Jun 2025' }
                  ].map((cert, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:border-blue-100 transition-all">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-xl ${cert.color} flex items-center justify-center font-black text-xs`}>
                          {cert.type}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{cert.label}</p>
                          <p className="text-xs text-gray-500 font-medium">Valid until {cert.expiry}</p>
                        </div>
                      </div>
                      <Badge variant="success" className="font-bold">Active</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Assigned Projects</h2>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="px-3 py-1 font-bold">{companyProjects.length} Projects</Badge>
                <Button onClick={() => setIsCreateProjectModalOpen(true)} className="bg-[#1D4F6D] hover:bg-[#163a50] text-white">Create Project</Button>
              </div>
            </div>
            <ProjectTable data={companyProjects} />
          </div>
        )}

        {activeTab === 'contacts' && <CompanyContacts />}
        {activeTab === 'performance' && <CompanyPerformance />}
        {activeTab === 'documents' && <CompanyDocuments />}
      </div>

      {/* Modals */}
      <CreateProjectModal
        isOpen={isCreateProjectModalOpen}
        onClose={() => setIsCreateProjectModalOpen(false)}
        onCreateProject={async (project) => {
          console.log('Creating project', project);
          setIsCreateProjectModalOpen(false);
        }}
        preselectedCompanyId={company.id}
        preselectedCompanyName={company.name}
      />
      <ContactCompanyModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        companyName={company.name}
      />
      <EditCompanyProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        company={company}
      />
      <PublicLinkModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        targetName={company.name}
        existingLink={company.publicLink}
      />
    </div>
  );
}