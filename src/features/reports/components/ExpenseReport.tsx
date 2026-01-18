import { Card } from '@/shared/components/ui/Card';
import { Table, Column } from '@/shared/components/ui/Table';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';
import { ExternalLink } from 'lucide-react';
import { mockExpenses } from '@/services/mock/mockData';
import { Expense } from '@/shared/types';
import { getStatusColor } from '@/shared/utils';

export function ExpenseReport() {
    const columns: Column<Expense>[] = [
        {
            key: 'workerName',
            header: 'Worker',
            sortable: true,
            render: (record) => (
                <div>
                    <div className="font-medium">{record.workerName}</div>
                    <div className="text-xs text-gray-500">{new Date(record.date).toLocaleDateString()}</div>
                </div>
            )
        },
        {
            key: 'category',
            header: 'Category',
            sortable: true,
            render: (record) => <Badge variant="secondary">{record.category}</Badge>
        },
        {
            key: 'description',
            header: 'Description',
            render: (record) => (
                <div className="max-w-[200px] truncate" title={record.description}>
                    {record.description}
                </div>
            )
        },
        {
            key: 'project',
            header: 'Project',
            render: (record) => (
                <span className="text-sm font-medium">{record.projectName || 'N/A'}</span>
            )
        },
        {
            key: 'amount',
            header: 'Amount',
            sortable: true,
            render: (record) => <span className="font-semibold">${record.amount.toFixed(2)}</span>
        },
        {
            key: 'status',
            header: 'Status',
            render: (record) => (
                <Badge className={getStatusColor(record.status)}>
                    {record.status}
                </Badge>
            )
        },
        {
            key: 'actions',
            header: 'Actions',
            render: (record) => (
                <div className="flex gap-2">
                    {record.receiptUrl && (
                        <Button size="sm" variant="ghost" onClick={() => window.open(record.receiptUrl, '_blank')}>
                            <ExternalLink className="w-4 h-4 text-blue-600" />
                        </Button>
                    )}
                </div>
            )
        }
    ];

    const totalExpenses = mockExpenses.reduce((sum, e) => sum + e.amount, 0);
    const pendingExpenses = mockExpenses.filter(e => e.status === 'pending').reduce((sum, e) => sum + e.amount, 0);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-6">
                    <div className="text-sm text-gray-500">Total Expenses (All Time)</div>
                    <div className="text-3xl font-bold text-gray-900 mt-2">${totalExpenses.toFixed(2)}</div>
                </Card>
                <Card className="p-6">
                    <div className="text-sm text-gray-500">Pending Approval</div>
                    <div className="text-3xl font-bold text-yellow-600 mt-2">${pendingExpenses.toFixed(2)}</div>
                </Card>
            </div>

            <Card className="p-0 overflow-hidden">
                <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                    <h3 className="text-lg font-semibold text-gray-900">Expense Breakdown</h3>
                    <p className="text-sm text-gray-500">Track project and worker expenditures</p>
                </div>
                <Table data={mockExpenses} columns={columns} />
            </Card>
        </div>
    );
}
