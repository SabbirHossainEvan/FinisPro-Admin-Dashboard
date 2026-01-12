import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Progress } from '../ui/Progress';
import { formatCurrency } from '../../lib/utils';
const budgets = [{
  project: 'Skyline Tower',
  total: 5000000,
  spent: 3250000,
  status: 'On Track'
}, {
  project: 'Harbor View',
  total: 3500000,
  spent: 2800000,
  status: 'At Risk'
}, {
  project: 'Metro Station',
  total: 8200000,
  spent: 4100000,
  status: 'On Track'
}, {
  project: 'River Bridge',
  total: 2100000,
  spent: 1950000,
  status: 'Over Budget'
}];
export function BudgetOverview() {
  return <Card className="h-full">
      <CardHeader>
        <CardTitle>Budget Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {budgets.map(item => {
        const percentage = item.spent / item.total * 100;
        return <div key={item.project} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">
                  {item.project}
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {formatCurrency(item.spent)} / {formatCurrency(item.total)}
                </span>
              </div>
              <Progress value={percentage} className={percentage > 100 ? 'bg-red-100' : undefined} />
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">
                  {percentage.toFixed(1)}% Used
                </span>
                <span className={item.status === 'On Track' ? 'text-green-600' : item.status === 'At Risk' ? 'text-yellow-600' : 'text-red-600'}>
                  {item.status}
                </span>
              </div>
            </div>;
      })}
      </CardContent>
    </Card>;
}