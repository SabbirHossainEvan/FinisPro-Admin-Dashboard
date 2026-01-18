import { useState } from 'react';
import { Save, RotateCcw } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Select } from '@/shared/components/ui/Select';
import { mockPayrollConfig } from '@/services/mock/mockData';
import { PayrollConfig } from '@/shared/types';

export function PayrollConfigurationPage() {
    const [config, setConfig] = useState<PayrollConfig>(mockPayrollConfig);

    const handleSave = () => {
        console.log('Saving configuration:', config);
        // In real app, call API to save configuration
    };

    const handleReset = () => {
        setConfig(mockPayrollConfig);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Payroll Configuration</h1>
                    <p className="mt-1 text-gray-600">Configure Canadian payroll formulas and deduction rates</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" onClick={handleReset}>
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset
                    </Button>
                    <Button onClick={handleSave}>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                    </Button>
                </div>
            </div>

            {/* Payroll Period */}
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Payroll Period</h3>
                <div className="max-w-md">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Period</label>
                    <Select
                        value={config.period}
                        onChange={(e) => setConfig({ ...config, period: e.target.value as any })}
                        options={[
                            { value: 'weekly', label: 'Weekly' },
                            { value: 'biweekly', label: 'Biweekly' },
                            { value: 'monthly', label: 'Monthly' }
                        ]}
                    />
                    <p className="text-sm text-gray-500 mt-2">
                        Choose how frequently payroll is processed
                    </p>
                </div>
            </Card>

            {/* Employee Deductions */}
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Employee Deductions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            CPP Employee (%)
                        </label>
                        <Input
                            type="number"
                            step="0.01"
                            value={config.cppEmployee}
                            onChange={(e) => setConfig({ ...config, cppEmployee: parseFloat(e.target.value) })}
                        />
                        <p className="text-sm text-gray-500 mt-1">Canada Pension Plan employee contribution</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            EI Employee (%)
                        </label>
                        <Input
                            type="number"
                            step="0.01"
                            value={config.eiEmployee}
                            onChange={(e) => setConfig({ ...config, eiEmployee: parseFloat(e.target.value) })}
                        />
                        <p className="text-sm text-gray-500 mt-1">Employment Insurance employee premium</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Federal Tax (%)
                        </label>
                        <Input
                            type="number"
                            step="0.01"
                            value={config.federalTax}
                            onChange={(e) => setConfig({ ...config, federalTax: parseFloat(e.target.value) })}
                        />
                        <p className="text-sm text-gray-500 mt-1">Federal income tax rate</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Provincial Tax (%)
                        </label>
                        <Input
                            type="number"
                            step="0.01"
                            value={config.provincialTax}
                            onChange={(e) => setConfig({ ...config, provincialTax: parseFloat(e.target.value) })}
                        />
                        <p className="text-sm text-gray-500 mt-1">Provincial income tax rate</p>
                    </div>
                </div>
            </Card>

            {/* Employer Contributions */}
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Employer Contributions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            CPP Employer (%)
                        </label>
                        <Input
                            type="number"
                            step="0.01"
                            value={config.cppEmployer}
                            onChange={(e) => setConfig({ ...config, cppEmployer: parseFloat(e.target.value) })}
                        />
                        <p className="text-sm text-gray-500 mt-1">Canada Pension Plan employer contribution</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            EI Employer (%)
                        </label>
                        <Input
                            type="number"
                            step="0.01"
                            value={config.eiEmployer}
                            onChange={(e) => setConfig({ ...config, eiEmployer: parseFloat(e.target.value) })}
                        />
                        <p className="text-sm text-gray-500 mt-1">Employment Insurance employer premium</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            WSIB Employer (%)
                        </label>
                        <Input
                            type="number"
                            step="0.01"
                            value={config.wsibEmployer}
                            onChange={(e) => setConfig({ ...config, wsibEmployer: parseFloat(e.target.value) })}
                        />
                        <p className="text-sm text-gray-500 mt-1">Workplace Safety and Insurance Board premium</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Vacation Pay (%)
                        </label>
                        <Input
                            type="number"
                            step="0.01"
                            value={config.vacationPay}
                            onChange={(e) => setConfig({ ...config, vacationPay: parseFloat(e.target.value) })}
                        />
                        <p className="text-sm text-gray-500 mt-1">Vacation pay percentage</p>
                    </div>
                </div>
            </Card>

            {/* Sample Calculation */}
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Sample Calculation</h3>
                <p className="text-gray-600 mb-4">
                    Based on current settings, here's a sample payroll calculation for 80 hours at $45.50/hour:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg space-y-3">
                    <div className="flex justify-between">
                        <span className="text-gray-700">Gross Pay:</span>
                        <span className="font-semibold">$3,640.00</span>
                    </div>
                    <div className="border-t pt-3">
                        <div className="text-sm text-gray-600 mb-2">Employee Deductions:</div>
                        <div className="flex justify-between text-sm ml-4">
                            <span>CPP Employee ({config.cppEmployee}%):</span>
                            <span className="text-red-600">-$216.58</span>
                        </div>
                        <div className="flex justify-between text-sm ml-4">
                            <span>EI Employee ({config.eiEmployee}%):</span>
                            <span className="text-red-600">-$60.42</span>
                        </div>
                        <div className="flex justify-between text-sm ml-4">
                            <span>Federal Tax ({config.federalTax}%):</span>
                            <span className="text-red-600">-$546.00</span>
                        </div>
                        <div className="flex justify-between text-sm ml-4">
                            <span>Provincial Tax ({config.provincialTax}%):</span>
                            <span className="text-red-600">-$183.82</span>
                        </div>
                    </div>
                    <div className="border-t pt-3 flex justify-between text-lg font-bold">
                        <span>Net Pay:</span>
                        <span className="text-green-600">$2,633.18</span>
                    </div>
                    <div className="border-t pt-3">
                        <div className="text-sm text-gray-600 mb-2">Employer Costs:</div>
                        <div className="flex justify-between text-sm ml-4">
                            <span>CPP Employer ({config.cppEmployer}%):</span>
                            <span>+$216.58</span>
                        </div>
                        <div className="flex justify-between text-sm ml-4">
                            <span>EI Employer ({config.eiEmployer}%):</span>
                            <span>+$84.45</span>
                        </div>
                        <div className="flex justify-between text-sm ml-4">
                            <span>WSIB Employer ({config.wsibEmployer}%):</span>
                            <span>+$51.69</span>
                        </div>
                    </div>
                    <div className="border-t pt-3 flex justify-between text-lg font-bold">
                        <span>Total Employer Cost:</span>
                        <span className="text-purple-600">$3,992.72</span>
                    </div>
                </div>
            </Card>
        </div>
    );
}
