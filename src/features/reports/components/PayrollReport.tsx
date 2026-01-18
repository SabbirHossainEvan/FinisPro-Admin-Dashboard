import { Card } from '@/shared/components/ui/Card';
import { Table, Column } from '@/shared/components/ui/Table';
import { Badge } from '@/shared/components/ui/Badge';
import { Button } from '@/shared/components/ui/Button';
import { Download, Eye } from 'lucide-react';
import { mockPayrollRecords } from '@/services/mock/mockData';
import { PayrollRecord } from '@/shared/types';

export function PayrollReport() {
    const columns: Column<PayrollRecord>[] = [
        {
            key: 'workerName',
            header: 'Worker',
            sortable: true,
            render: (record) => (
                <div>
                    <div className="font-medium">{record.workerName}</div>
                    <div className="text-xs text-gray-500">ID: {record.workerId}</div>
                </div>
            )
        },
        {
            key: 'period',
            header: 'Pay Period',
            render: (record) => (
                <div className="text-sm">
                    {record.period}
                </div>
            )
        },
        {
            key: 'hoursWorked',
            header: 'Hours',
            sortable: true,
            render: (record) => <span>{record.hoursWorked}h</span>
        },
        {
            key: 'grossPay',
            header: 'Gross Pay',
            sortable: true,
            render: (record) => <span>${record.grossPay.toFixed(2)}</span>
        },
        {
            key: 'deductions',
            header: 'Deductions',
            render: (record) => (
                <span className="text-red-600">
                    -${Object.values(record.deductions).reduce((a, b) => a + b, 0).toFixed(2)}
                </span>
            )
        },
        {
            key: 'netPay',
            header: 'Net Pay',
            sortable: true,
            render: (record) => (
                <span className="font-bold text-green-600">
                    ${record.netPay.toFixed(2)}
                </span>
            )
        },
        {
            key: 'status',
            header: 'Status',
            render: (record) => (
                <Badge variant={record.status === 'approved' ? 'success' : 'default'}>
                    {record.status}
                </Badge>
            )
        },
        {
            key: 'actions',
            header: 'Actions',
            render: () => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost">
                        <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost">
                        <Download className="w-4 h-4" />
                    </Button>
                </div>
            )
        }
    ];

    return (
        <Card className="p-0 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">Payroll Summary</h3>
                    <p className="text-sm text-gray-500">View and export worker payslips</p>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">
                        ${mockPayrollRecords.reduce((sum, r) => sum + r.netPay, 0).toFixed(2)}
                    </div>
                    <div className="text-xs text-gray-500">Total Net Pay (This Period)</div>
                </div>
            </div>
            <Table data={mockPayrollRecords} columns={columns} />
        </Card>
    );
}
