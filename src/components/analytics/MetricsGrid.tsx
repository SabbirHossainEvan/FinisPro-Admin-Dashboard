import React from 'react';
import { Card, CardContent } from '../ui/Card';
import { ArrowUpRight, ArrowDownRight, Users, Building2, DollarSign, Activity } from 'lucide-react';
import { cn } from '../../lib/utils';
const metrics = [{
  title: 'Total Revenue',
  value: '$4.2M',
  trend: 12.5,
  icon: DollarSign,
  color: 'text-green-600',
  bg: 'bg-green-50'
}, {
  title: 'Active Projects',
  value: '48',
  trend: 8.2,
  icon: Building2,
  color: 'text-blue-600',
  bg: 'bg-blue-50'
}, {
  title: 'Workforce',
  value: '324',
  trend: -2.4,
  icon: Users,
  color: 'text-orange-600',
  bg: 'bg-orange-50'
}, {
  title: 'Efficiency',
  value: '94%',
  trend: 5.1,
  icon: Activity,
  color: 'text-purple-600',
  bg: 'bg-purple-50'
}];
export function MetricsGrid() {
  return <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map(metric => <Card key={metric.title}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={cn('p-2 rounded-lg', metric.bg, metric.color)}>
                <metric.icon className="h-5 w-5" />
              </div>
              <span className={cn('flex items-center text-xs font-medium', metric.trend >= 0 ? 'text-green-600' : 'text-red-600')}>
                {metric.trend >= 0 ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                {Math.abs(metric.trend)}%
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">
                {metric.title}
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">
                {metric.value}
              </h3>
            </div>
          </CardContent>
        </Card>)}
    </div>;
}