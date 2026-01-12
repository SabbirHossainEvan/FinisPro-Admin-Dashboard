import React from 'react';
import { MetricsGrid } from '../components/analytics/MetricsGrid';
import { AnalyticsChart } from '../components/analytics/AnalyticsChart';
import { Button } from '../components/ui/Button';
import { Select } from '../components/ui/Select';
import { Download, Calendar } from 'lucide-react';
const projectData = [{
  name: 'Jan',
  completed: 20,
  active: 45
}, {
  name: 'Feb',
  completed: 25,
  active: 48
}, {
  name: 'Mar',
  completed: 35,
  active: 52
}, {
  name: 'Apr',
  completed: 45,
  active: 50
}, {
  name: 'May',
  completed: 55,
  active: 55
}, {
  name: 'Jun',
  completed: 65,
  active: 58
}];
const budgetData = [{
  name: 'Skyline',
  budget: 1200000,
  actual: 1150000
}, {
  name: 'Harbor',
  budget: 850000,
  actual: 920000
}, {
  name: 'Metro',
  budget: 2100000,
  actual: 1800000
}, {
  name: 'River',
  budget: 650000,
  actual: 600000
}];
const workforceData = [{
  name: 'Site A',
  value: 120
}, {
  name: 'Site B',
  value: 85
}, {
  name: 'Site C',
  value: 65
}, {
  name: 'HQ',
  value: 54
}];
export function AnalyticsPage() {
  return <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Analytics & Reporting
          </h1>
          <p className="text-gray-500">
            Performance metrics and data visualization
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4" />
            <span>Last 30 Days</span>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <MetricsGrid />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AnalyticsChart title="Project Completion Trends" type="area" data={projectData} dataKeys={[{
        key: 'completed',
        color: '#10B981',
        name: 'Completed %'
      }, {
        key: 'active',
        color: '#1D4F6D',
        name: 'Active Projects'
      }]} />
        <AnalyticsChart title="Budget vs Actual" type="bar" data={budgetData} dataKeys={[{
        key: 'budget',
        color: '#1D4F6D',
        name: 'Budget'
      }, {
        key: 'actual',
        color: '#FF6B35',
        name: 'Actual Cost'
      }]} />
        <AnalyticsChart title="Workforce Distribution" type="pie" data={workforceData} dataKeys={[{
        key: 'value',
        color: '#1D4F6D'
      }, {
        key: 'value',
        color: '#FF6B35'
      }, {
        key: 'value',
        color: '#10B981'
      }, {
        key: 'value',
        color: '#F59E0B'
      }]} />
        <AnalyticsChart title="Safety Incidents" type="line" data={[{
        name: 'W1',
        incidents: 2
      }, {
        name: 'W2',
        incidents: 0
      }, {
        name: 'W3',
        incidents: 3
      }, {
        name: 'W4',
        incidents: 1
      }]} dataKeys={[{
        key: 'incidents',
        color: '#EF4444',
        name: 'Incidents'
      }]} />
      </div>
    </div>;
}