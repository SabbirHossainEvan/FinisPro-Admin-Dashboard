import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';

const data = [
    { name: 'Jan', budget: 100000, actual: 65000 },
    { name: 'Feb', budget: 100000, actual: 45000 },
    { name: 'Mar', budget: 100000, actual: 78000 },
    { name: 'Apr', budget: 100000, actual: 52000 },
    { name: 'May', budget: 100000, actual: 90000 },
    { name: 'Jun', budget: 120000, actual: 60000 },
    { name: 'Jul', budget: 120000, actual: 40000 },
    { name: 'Aug', budget: 120000, actual: 55000 },
    { name: 'Sep', budget: 120000, actual: 70000 },
    { name: 'Oct', budget: 150000, actual: 85000 },
    { name: 'Nov', budget: 150000, actual: 48000 },
    { name: 'Dec', budget: 150000, actual: 62000 },
];

export function FinancialAnalysisChart() {
    return (
        <Card className="border-gray-100 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 flex flex-row items-center justify-between py-4">
                <div>
                    <CardTitle className="text-lg font-bold text-gray-900">Financial Analysis</CardTitle>
                    <p className="text-xs text-gray-500 font-medium mt-0.5">Monthly budget vs actual expenditure</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-sm bg-[#1D4F6D]"></div>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Actual</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-sm bg-gray-200"></div>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Budget</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-6">
                <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 'bold' }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 'bold' }}
                            />
                            <Tooltip
                                cursor={{ fill: '#F9FAFB' }}
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length >= 2) {
                                        return (
                                            <div className="bg-white p-3 shadow-xl rounded-xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">{payload[0].payload.name}</p>
                                                <div className="space-y-1.5">
                                                    <div className="flex items-center justify-between gap-4">
                                                        <div className="flex items-center gap-1.5">
                                                            <div className="h-2 w-2 rounded-full bg-[#1D4F6D]" />
                                                            <span className="text-xs font-medium text-gray-600">Actual:</span>
                                                        </div>
                                                        <span className="text-xs font-bold text-gray-900">${(payload[0].value as number).toLocaleString()}</span>
                                                    </div>
                                                    <div className="flex items-center justify-between gap-4">
                                                        <div className="flex items-center gap-1.5">
                                                            <div className="h-2 w-2 rounded-full bg-gray-300" />
                                                            <span className="text-xs font-medium text-gray-600">Budget:</span>
                                                        </div>
                                                        <span className="text-xs font-bold text-gray-900">${(payload[1].value as number).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar dataKey="actual" fill="#1D4F6D" radius={[4, 4, 0, 0]} barSize={24} />
                            <Bar dataKey="budget" fill="#E5E7EB" radius={[4, 4, 0, 0]} barSize={24} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="mt-8 flex items-center justify-between pt-6 border-t border-gray-100">
                    <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Project Budget</p>
                        <p className="text-2xl font-black text-gray-900">$1,250,000</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Remaining Balance</p>
                        <p className="text-xl font-bold text-green-600">$437,500</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
