import { useState } from 'react';
import { FileText, Download, Calendar, TrendingUp } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/ui/PageHeader';
import { Select } from '../components/ui/Select';
import { DatePicker } from '../components/ui/DatePicker';
import { PayrollReport } from '../components/reports/PayrollReport';
import { InvoiceReport } from '../components/reports/InvoiceReport';
import { PerformanceReport } from '../components/reports/PerformanceReport';
import { ExpenseReport } from '../components/reports/ExpenseReport';

export function ReportsPage() {
    const [reportType, setReportType] = useState('payroll');
    const [periodType, setPeriodType] = useState('monthly');
    const [generated, setGenerated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [startDate, setStartDate] = useState<Date | undefined>(new Date());
    const [endDate, setEndDate] = useState<Date | undefined>(new Date());

    const reports = [
        { type: 'payroll', label: 'Payroll Reports', icon: FileText, color: 'blue', description: 'Worker payslips and tax deductions' },
        { type: 'invoice', label: 'Project Invoices', icon: FileText, color: 'green', description: 'Client billing and project budgets' },
        { type: 'performance', label: 'Worker Performance', icon: TrendingUp, color: 'purple', description: 'Attendance scores and task completion' },
        { type: 'expense', label: 'Expense Reports', icon: FileText, color: 'orange', description: 'Reimbursements and tool costs' }
    ];

    const handleGenerate = () => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setGenerated(true);
        }, 800);
    };

    const renderReportContent = () => {
        if (isLoading) {
            return (
                <div className="p-12 text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-500">Generating report data...</p>
                </div>
            );
        }

        if (!generated) {
            return (
                <div className="p-12 text-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                    <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <h3 className="text-lg font-medium text-gray-900">No Report Generated</h3>
                    <p className="text-gray-500 max-w-md mx-auto mt-1">
                        Select your report parameters above and click "Generate Report" to view analytics.
                    </p>
                </div>
            );
        }

        switch (reportType) {
            case 'payroll': return <PayrollReport />;
            case 'invoice': return <InvoiceReport />;
            case 'performance': return <PerformanceReport />;
            case 'expense': return <ExpenseReport />;
            default: return null;
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <PageHeader
                title="Reports & Analytics"
                description="Generate comprehensive insights for your organization"
                icon={FileText}
            >
                <Button variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Reports
                </Button>
                <Button>
                    <Download className="w-4 h-4 mr-2" />
                    Export All Data
                </Button>
            </PageHeader>

            {/* Report Type Selector */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {reports.map(report => {
                    const Icon = report.icon;
                    const isSelected = reportType === report.type;
                    return (
                        <Card
                            key={report.type}
                            className={`p-4 cursor-pointer transition-all border-2 ${isSelected
                                ? `border-${report.color}-500 bg-${report.color}-50`
                                : 'border-transparent hover:border-gray-200 hover:shadow-md'
                                }`}
                            onClick={() => {
                                setReportType(report.type);
                                setGenerated(false); // Reset on switch
                            }}
                        >
                            <div className="flex items-start gap-4">
                                <div className={`p-3 rounded-lg ${isSelected ? `bg-${report.color}-100` : 'bg-gray-100'}`}>
                                    <Icon className={`w-6 h-6 ${isSelected ? `text-${report.color}-600` : 'text-gray-600'}`} />
                                </div>
                                <div>
                                    <h3 className={`font-semibold ${isSelected ? `text-${report.color}-900` : 'text-gray-900'}`}>
                                        {report.label}
                                    </h3>
                                    <p className={`text-xs mt-1 ${isSelected ? `text-${report.color}-700` : 'text-gray-500'}`}>
                                        {report.description}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Configuration Panel */}
            <Card className="p-6 border-l-4 border-l-blue-600">
                <div className="flex flex-col md:flex-row gap-6 items-end">
                    <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Period Frequency</label>
                            <Select
                                value={periodType}
                                onChange={(e) => setPeriodType(e.target.value)}
                                options={[
                                    { value: 'daily', label: 'Daily Summary' },
                                    { value: 'weekly', label: 'Weekly Report' },
                                    { value: 'biweekly', label: 'Bi-Weekly (Payroll)' },
                                    { value: 'monthly', label: 'Monthly Overview' },
                                    { value: 'yearly', label: 'Year Only' }
                                ]}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                            <DatePicker date={startDate} setDate={setStartDate} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                            <DatePicker date={endDate} setDate={setEndDate} />
                        </div>
                    </div>
                    <Button
                        size="lg"
                        className="w-full md:w-auto min-w-[150px]"
                        onClick={handleGenerate}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Processing...' : 'Generate Report'}
                    </Button>
                </div>
            </Card>

            {/* Report Content Area */}
            <div className="min-h-[400px]">
                {renderReportContent()}
            </div>
        </div>
    );
}
