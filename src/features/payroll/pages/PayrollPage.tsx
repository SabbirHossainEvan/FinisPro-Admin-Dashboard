import { useState } from 'react';
import { DollarSign, Calendar, Settings, FileText, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import { mockPayrollConfig, mockPayrollRecords } from '@/services/mock/mockData';
import { PayrollCalculator } from '@/shared/utils';
import { Table, Column } from '@/shared/components/ui/Table';
import { Badge } from '@/shared/components/ui/Badge';
import { PayrollRecord } from '@/shared/types';

export function PayrollPage() {
    const [config] = useState(mockPayrollConfig);
    const [records] = useState(mockPayrollRecords);
    const [calculationMethod, setCalculationMethod] = useState<'hourly' | 'task_based'>('hourly');

    // Mock task-based earnings (in real app, fetch from approved tasks)
    const taskBasedEarnings = records.map(r => ({
        ...r,
        grossPay: r.id === '1' ? 1200 : r.id === '2' ? 850 : 2500, // Example values based on 'completed tasks'
        netPay: (r.id === '1' ? 1200 : r.id === '2' ? 850 : 2500) * 0.85 // Approx net
    }));

    const activeRecords = calculationMethod === 'hourly' ? records : taskBasedEarnings;

    const totalGrossPay = activeRecords.reduce((sum, r) => sum + r.grossPay, 0);
    const totalNetPay = activeRecords.reduce((sum, r) => sum + r.netPay, 0);
    const totalEmployerCost = activeRecords.reduce((sum, r) =>
        sum + r.grossPay + r.employerContributions.cppEmployer +
        r.employerContributions.eiEmployer + r.employerContributions.wsibEmployer, 0
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <PageHeader
                title="Payroll Management"
                description="Manage payroll, deductions, and Canadian tax calculations"
                icon={DollarSign}
            >
                <div className="flex items-center bg-gray-100 p-1 rounded-lg mr-4 border border-gray-200">
                    <button
                        onClick={() => setCalculationMethod('hourly')}
                        className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-all ${calculationMethod === 'hourly' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        Hourly
                    </button>
                    <button
                        onClick={() => setCalculationMethod('task_based')}
                        className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-all ${calculationMethod === 'task_based' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        Task-Based
                    </button>
                </div>
                <Link to="/payroll/configuration">
                    <Button variant="outline">
                        <Settings className="w-4 h-4 mr-2" />
                        Configuration
                    </Button>
                </Link>
                <Link to="/payroll/reports">
                    <Button>
                        <FileText className="w-4 h-4 mr-2" />
                        Generate Report
                    </Button>
                </Link>
            </PageHeader>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Total Gross Pay</div>
                            <div className="text-2xl font-bold text-gray-900 mt-2">
                                {PayrollCalculator.formatCurrency(totalGrossPay)}
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Total Net Pay</div>
                            <div className="text-2xl font-bold text-green-600 mt-2">
                                {PayrollCalculator.formatCurrency(totalNetPay)}
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Employer Cost</div>
                            <div className="text-2xl font-bold text-purple-600 mt-2">
                                {PayrollCalculator.formatCurrency(totalEmployerCost)}
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                            <TrendingUp className="w-6 h-6 text-purple-600" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Payroll Period</div>
                            <div className="text-2xl font-bold text-gray-900 mt-2 capitalize">
                                {config.period}
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-gray-600" />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Current Period */}
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Current Payroll Period</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                        <div className="text-sm text-gray-600">Period</div>
                        <div className="font-semibold mt-1">Jan 1 - Jan 15, 2026</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-600">Workers</div>
                        <div className="font-semibold mt-1">{records.length}</div>
                    </div>
                    <div>
                        <div className="text-sm text-gray-600">Status</div>
                        <div className="font-semibold mt-1 text-yellow-600">In Progress</div>
                    </div>
                    <div>
                        <Button className="w-full">Process Payroll</Button>
                    </div>
                </div>
            </Card>

            {/* Configuration Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Deductions (Employee)</h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-gray-700">CPP Employee</span>
                            <span className="font-semibold">{config.cppEmployee}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-700">EI Employee</span>
                            <span className="font-semibold">{config.eiEmployee}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-700">Federal Tax</span>
                            <span className="font-semibold">{config.federalTax}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-700">Provincial Tax</span>
                            <span className="font-semibold">{config.provincialTax}%</span>
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Employer Contributions</h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-gray-700">CPP Employer</span>
                            <span className="font-semibold">{config.cppEmployer}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-700">EI Employer</span>
                            <span className="font-semibold">{config.eiEmployer}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-700">WSIB Employer</span>
                            <span className="font-semibold">{config.wsibEmployer}%</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-700">Vacation Pay</span>
                            <span className="font-semibold">{config.vacationPay}%</span>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Recent Payroll Records */}
            <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Recent Payroll Records</h3>
                    <div className="flex gap-2">
                        <Badge variant="outline" className="text-indigo-600 border-indigo-200">
                            Mode: {calculationMethod === 'hourly' ? 'Hourly Rate' : 'Task Value'}
                        </Badge>
                        <Link to="/payroll/reports">
                            <Button variant="outline" size="sm">View All</Button>
                        </Link>
                    </div>
                </div>
                <PayrollTable data={activeRecords} />
            </Card>
        </div>
    );
}

function PayrollTable({ data }: { data: PayrollRecord[] }) {
    const columns: Column<PayrollRecord>[] = [
        {
            key: 'workerName',
            header: 'Worker',
            render: (row) => <span className="font-medium">{row.workerName}</span>
        },
        {
            key: 'period',
            header: 'Period',
            render: (row) => <span className="text-sm text-gray-600">{row.period}</span>
        },
        {
            key: 'hoursWorked',
            header: 'Hours',
            render: (row) => <span>{row.hoursWorked}h</span>
        },
        {
            key: 'grossPay',
            header: 'Gross Pay',
            render: (row) => <span className="font-semibold">{PayrollCalculator.formatCurrency(row.grossPay)}</span>
        },
        {
            key: 'deductions',
            header: 'Deductions',
            render: (row) => (
                <span className="text-red-600">
                    -{PayrollCalculator.formatCurrency(
                        row.deductions.cppEmployee +
                        row.deductions.eiEmployee +
                        row.deductions.federalTax +
                        row.deductions.provincialTax
                    )}
                </span>
            )
        },
        {
            key: 'netPay',
            header: 'Net Pay',
            render: (row) => <span className="font-bold text-green-600">{PayrollCalculator.formatCurrency(row.netPay)}</span>
        },
        {
            key: 'status',
            header: 'Status',
            render: (row) => (
                <Badge variant={
                    row.status === 'paid' ? 'info' :
                        row.status === 'approved' ? 'success' : 'secondary'
                }>
                    {row.status}
                </Badge>
            )
        }
    ];

    return <Table columns={columns} data={data} />;
}
