import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, HardHat, DollarSign, ClipboardList, CheckCircle2, MapPin, CreditCard } from 'lucide-react';
import { KPICard } from '../components/dashboard/KPICard';
import { StatCard } from '../components/dashboard/StatCard';
import { ProjectProgressChart } from '../components/dashboard/ProjectProgressChart';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { SegmentedIndicator } from '../components/dashboard/SegmentedIndicator';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

export function SuperAdminDashboard() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('monthly');

  // Dynamic values based on filter
  const getKpiValues = () => {
    switch (activeFilter) {
      case 'daily':
        return { companies: '12', projects: '48', workforce: '324', payroll: '$42K', trends: [0.5, 1.2, -0.4, 2.1] };
      case 'weekly':
        return { companies: '12', projects: '48', workforce: '324', payroll: '$280K', trends: [2.1, 4.5, -1.2, 3.8] };
      case 'yearly':
        return { companies: '142', projects: '584', workforce: '1,240', payroll: '$14.2M', trends: [15.2, 18.5, 12.4, 11.1] };
      default: // monthly
        return { companies: '12', projects: '48', workforce: '324', payroll: '$1.2M', trends: [8.2, 12.5, -2.4, 5.1] };
    }
  };

  const getStatValues = () => {
    switch (activeFilter) {
      case 'daily':
        return { attendance: 99.1, alerts: 2, revenue: 2800, trends: [0.2, -80, 5.4] };
      case 'weekly':
        return { attendance: 98.5, alerts: 8, revenue: 19500, trends: [1.1, -25, 8.2] };
      case 'yearly':
        return { attendance: 96.8, alerts: 142, revenue: 984000, trends: [4.5, 12, 15.6] };
      default: // monthly
        return { attendance: 98.2, alerts: 12, revenue: 84300, trends: [2.4, -15, 12.5] };
    }
  };

  const kpis = getKpiValues();
  const stats = getStatValues();

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
  };

  return (
    <div className="space-y-8 pb-12">
      <DashboardHeader
        onFilterChange={handleFilterChange}
        onCustomDateChange={(start, end) => console.log(start, end)}
      />

      {/* Top Row - KPIs */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Active Companies" value={kpis.companies} trend={kpis.trends[0]} icon={Building2} color="blue" />
        <KPICard title="Active Projects" value={kpis.projects} trend={kpis.trends[1]} icon={ClipboardList} color="blue" />
        <KPICard title="Total Workforce" value={kpis.workforce} trend={kpis.trends[2]} icon={HardHat} color="green" />
        <KPICard title="Payroll Cost" value={kpis.payroll} trend={kpis.trends[3]} icon={DollarSign} color="purple" />
      </div>

      {/* Second Row - Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Attendance Rate" value={stats.attendance} trend={stats.trends[0]} icon={CheckCircle2} color="text-green-500" bgGradient="bg-gradient-to-br from-green-50 to-transparent" />
        <StatCard title="Geofence Alerts" value={stats.alerts} trend={stats.trends[1]} icon={MapPin} color="text-red-500" bgGradient="bg-gradient-to-br from-red-50 to-transparent" />
        <StatCard title="Subscription Rev" value={stats.revenue} trend={stats.trends[2]} icon={CreditCard} color="text-primary" bgGradient="bg-gradient-to-br from-blue-50 to-transparent" isCurrency />
      </div>

      {/* Third Row - Charts & Indicators */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ProjectProgressChart filter={activeFilter} />
        <SegmentedIndicator activeFilter={activeFilter} />
      </div>

      {/* Fourth Row - Activity Feed */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ActivityFeed />

        {/* Workforce Status Table (Simplified) */}
        <Card className="h-full border-gray-100 shadow-sm rounded-3xl overflow-hidden transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-4 bg-gray-50/30">
            <CardTitle className="text-lg font-bold text-gray-900 tracking-tight">
              Workforce Status
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/workforce')}
              className="text-xs font-bold text-[#1D4F6D] hover:bg-blue-50 underline"
            >
              View All
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <div className="divide-y divide-gray-50">
              {[
                { name: 'John Doe', site: 'Skyline Tower', role: 'Foreman', time: '8h 15m', status: 'On Time' },
                { name: 'Sarah Miller', site: 'Harbor View', role: 'Architect', time: '6h 45m', status: 'On Time' },
                { name: 'Robert Chen', site: 'Skyline Tower', role: 'Electrician', time: '7h 30m', status: 'On Time' },
                { name: 'Emma Wilson', site: 'Bridge Project', role: 'Safety Insp.', time: '4h 20m', status: 'On Break' },
                { name: 'David Smith', site: 'Skyline Tower', role: 'Installer', time: '9h 00m', status: 'Overtime' },
                { name: 'Lisa Wong', site: 'Harbor View', role: 'Manager', time: '8h 00m', status: 'On Time' },
              ].map((worker, i) => <div key={i} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50/80 transition-all cursor-default group">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className={cn(
                      "h-2.5 w-2.5 absolute right-0 bottom-0 rounded-full ring-2 ring-white shadow-sm",
                      worker.status === 'On Time' ? 'bg-green-500' : worker.status === 'On Break' ? 'bg-yellow-500' : 'bg-blue-500'
                    )} />
                    <img src={`https://i.pravatar.cc/150?u=${i + 20}`} alt="" className="h-11 w-11 rounded-full bg-gray-100 border border-gray-100 group-hover:scale-105 transition-transform" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 group-hover:text-[#1D4F6D] transition-colors leading-none">
                      {worker.name}
                    </p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1.5 leading-none">
                      {worker.site} • {worker.role}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-black text-gray-900">
                      {worker.time}
                    </p>
                    <p className={cn(
                      "text-[10px] font-bold uppercase tracking-wider mt-1",
                      worker.status === 'On Time' ? 'text-green-600' : worker.status === 'On Break' ? 'text-yellow-600' : 'text-blue-600'
                    )}>{worker.status}</p>
                  </div>
                </div>
              </div>)}
            </div>
          </CardContent>
        </Card>
      </div>


    </div>
  );
}