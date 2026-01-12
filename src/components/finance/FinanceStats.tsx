import React from 'react';
import { DollarSign, TrendingUp, CreditCard, PieChart } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { cn, formatCurrency } from '../../lib/utils';
interface StatCardProps {
  title: string;
  value: string | number;
  trend?: number;
  icon: React.ElementType;
  color: 'blue' | 'green' | 'orange' | 'purple';
}
function StatCard({
  title,
  value,
  trend,
  icon: Icon,
  color
}: StatCardProps) {
  const colorStyles = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600',
    purple: 'bg-purple-50 text-purple-600'
  };
  return <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className={cn('rounded-xl p-3', colorStyles[color])}>
            <Icon className="h-6 w-6" />
          </div>
          {trend !== undefined && <span className={cn('text-xs font-medium px-2 py-1 rounded-full', trend >= 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700')}>
              {trend > 0 ? '+' : ''}
              {trend}%
            </span>}
        </div>
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
        </div>
      </CardContent>
    </Card>;
}
export function FinanceStats() {
  return <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Total Budget" value={formatCurrency(12500000)} trend={0} icon={PieChart} color="blue" />
      <StatCard title="Total Expenses" value={formatCurrency(8245000)} trend={12.5} icon={CreditCard} color="orange" />
      <StatCard title="Revenue" value={formatCurrency(15800000)} trend={8.2} icon={DollarSign} color="green" />
      <StatCard title="Net Profit" value={formatCurrency(7555000)} trend={5.4} icon={TrendingUp} color="purple" />
    </div>;
}