import React from 'react';
import { FinanceStats } from '../components/finance/FinanceStats';
import { BudgetOverview } from '../components/finance/BudgetOverview';
import { ExpenseTable } from '../components/finance/ExpenseTable';
import { InvoiceList } from '../components/finance/InvoiceList';
import { Button } from '../components/ui/Button';
import { Plus, Download } from 'lucide-react';
import { AnalyticsChart } from '../components/analytics/AnalyticsChart';
const cashFlowData = [{
  name: 'Jan',
  income: 450000,
  expenses: 320000
}, {
  name: 'Feb',
  income: 520000,
  expenses: 350000
}, {
  name: 'Mar',
  income: 480000,
  expenses: 410000
}, {
  name: 'Apr',
  income: 610000,
  expenses: 380000
}, {
  name: 'May',
  income: 550000,
  expenses: 420000
}, {
  name: 'Jun',
  income: 670000,
  expenses: 450000
}];
export function FinancePage() {
  return <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Budget & Finance</h1>
          <p className="text-gray-500">
            Manage budgets, expenses, and financial reports
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Expense
          </Button>
        </div>
      </div>

      {/* Stats */}
      <FinanceStats />

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          <AnalyticsChart title="Cash Flow Analysis" type="bar" data={cashFlowData} dataKeys={[{
          key: 'income',
          color: '#10B981',
          name: 'Income'
        }, {
          key: 'expenses',
          color: '#EF4444',
          name: 'Expenses'
        }]} />
          <div className="rounded-xl border border-gray-100 bg-white shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Recent Expenses
            </h2>
            <ExpenseTable />
          </div>
        </div>

        {/* Right Column (1/3) */}
        <div className="space-y-6">
          <BudgetOverview />
          <InvoiceList />
        </div>
      </div>
    </div>;
}