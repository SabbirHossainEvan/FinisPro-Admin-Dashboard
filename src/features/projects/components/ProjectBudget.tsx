import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const budgetData = [
    { name: 'Labor', value: 450000, color: '#3B82F6' },
    { name: 'Materials', value: 300000, color: '#10B981' },
    { name: 'Equipment', value: 150000, color: '#F59E0B' },
    { name: 'Overhead', value: 100000, color: '#8B5CF6' },
];

const expenditureData = [
    { month: 'Jan', budget: 80000, actual: 75000 },
    { month: 'Feb', budget: 90000, actual: 95000 },
    { month: 'Mar', budget: 100000, actual: 98000 },
    { month: 'Apr', budget: 110000, actual: 115000 },
    { month: 'May', budget: 120000, actual: 118000 },
];

export function ProjectBudget() {
    const totalBudget = 1200000;
    const spent = 850000;
    const percentage = (spent / totalBudget) * 100;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white">
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-blue-100 text-sm font-medium">Total Budget</p>
                                <h3 className="text-2xl font-bold mt-1">${totalBudget.toLocaleString()}</h3>
                            </div>
                            <div className="p-3 bg-white/10 rounded-xl">
                                <DollarSign className="h-6 w-6 text-white" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-sm text-blue-100">
                            <span className="flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full">
                                <ArrowUpRight className="h-3 w-3" />
                                +5.4%
                            </span>
                            <span>vs initial estimate</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">Spent to Date</p>
                                <h3 className="text-2xl font-bold mt-1 text-gray-900">${spent.toLocaleString()}</h3>
                            </div>
                            <div className="p-3 bg-green-50 rounded-xl">
                                <TrendingUp className="h-6 w-6 text-green-600" />
                            </div>
                        </div>
                        <div className="mt-4 space-y-2">
                            <div className="flex justify-between text-xs font-medium">
                                <span className="text-gray-500">Utilization</span>
                                <span className="text-gray-900">{percentage.toFixed(1)}%</span>
                            </div>
                            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-green-500 rounded-full transition-all duration-1000"
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">Remaining</p>
                                <h3 className="text-2xl font-bold mt-1 text-gray-900">${(totalBudget - spent).toLocaleString()}</h3>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-xl">
                                <DollarSign className="h-6 w-6 text-orange-600" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                            <span className="flex items-center gap-1 text-red-600 font-medium">
                                <ArrowDownRight className="h-3 w-3" />
                                -2.1%
                            </span>
                            <span>Forecasted efficiency</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg font-bold">Allocation Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={budgetData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {budgetData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                            {budgetData.map((item) => (
                                <div key={item.name} className="flex items-center gap-2">
                                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-sm text-gray-600">{item.name}</span>
                                    <span className="text-sm font-bold ml-auto">${(item.value / 1000).toLocaleString()}k</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg font-bold">Monthly Expenditure</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={expenditureData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                                <Tooltip />
                                <Bar dataKey="budget" fill="#E5E7EB" radius={[4, 4, 0, 0]} barSize={20} name="Budget" />
                                <Bar dataKey="actual" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={20} name="Actual" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
