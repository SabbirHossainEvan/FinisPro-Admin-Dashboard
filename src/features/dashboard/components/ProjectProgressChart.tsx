import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { TrendingUp, Info, Award, AlertTriangle } from 'lucide-react';

const datasets: Record<string, any[]> = {
  monthly: [
    { name: 'Jan', value: 30 }, { name: 'Feb', value: 45 }, { name: 'Mar', value: 35 },
    { name: 'Apr', value: 50 }, { name: 'May', value: 45 }, { name: 'Jun', value: 60 },
    { name: 'Jul', value: 75 }, { name: 'Aug', value: 55 }, { name: 'Sep', value: 45 },
    { name: 'Oct', value: 65 }, { name: 'Nov', value: 50 }, { name: 'Dec', value: 40 }
  ],
  weekly: [
    { name: 'W1', value: 20 }, { name: 'W2', value: 35 }, { name: 'W3', value: 55 }, { name: 'W4', value: 75 }
  ],
  daily: [
    { name: 'Mon', value: 10 }, { name: 'Tue', value: 25 }, { name: 'Wed', value: 45 },
    { name: 'Thu', value: 65 }, { name: 'Fri', value: 85 }, { name: 'Sat', value: 95 }, { name: 'Sun', value: 75 }
  ],
  yearly: [
    { name: '2021', value: 40 }, { name: '2022', value: 65 }, { name: '2023', value: 85 }, { name: '2024', value: 76 }
  ]
};

interface ProjectProgressChartProps {
  filter?: string;
}

export function ProjectProgressChart({ filter = 'monthly' }: ProjectProgressChartProps) {
  const data = datasets[filter] || datasets.monthly;

  const getContextualInfo = () => {
    switch (filter) {
      case 'daily':
        return {
          x: 'Days of the Week',
          y: 'Completion %',
          period: 'This Week',
          insight: 'Weekend shows peak performance with 95% completion on Saturday. Maintain momentum into next week.',
          topPerformer: 'Saturday (95%)',
          avgCompletion: '63.6%',
          trend: 'Upward',
          recommendation: 'Focus on replicating Saturday\'s success factors on weekdays'
        };
      case 'weekly':
        return {
          x: 'Weeks',
          y: 'Completion %',
          period: 'This Month',
          insight: 'Strong upward trend with 75% completion in Week 4. Team velocity is accelerating consistently.',
          topPerformer: 'Week 4 (75%)',
          avgCompletion: '46.3%',
          trend: 'Accelerating',
          recommendation: 'Analyze Week 4 workflows to scale success patterns'
        };
      case 'yearly':
        return {
          x: 'Years',
          y: 'Completion %',
          period: '4-Year Trend',
          insight: '2023 marked peak performance at 85%. 2024 shows slight decline to 76% - review resource allocation.',
          topPerformer: '2023 (85%)',
          avgCompletion: '66.5%',
          trend: 'Declining',
          recommendation: 'Investigate 2024 factors and implement 2023 best practices'
        };
      default:
        return {
          x: 'Months',
          y: 'Completion %',
          period: 'This Year',
          insight: 'July achieved highest completion at 75%. Q3 shows strong performance with consistent 60%+ delivery.',
          topPerformer: 'July (75%)',
          avgCompletion: '49.6%',
          trend: 'Cyclical',
          recommendation: 'Leverage Q3 momentum for year-end sprint planning'
        };
    }
  };

  const contextInfo = getContextualInfo();
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));

  return (
    <Card className="col-span-2 h-full border-gray-100 shadow-sm rounded-3xl overflow-hidden transition-all hover:shadow-md">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
        <div className="flex-1">
          <CardTitle className="text-xl font-black text-gray-900 tracking-tight">
            Project Completion Forecast
          </CardTitle>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-3xl font-black text-[#1D4F6D]">76.3%</span>
            <span className="text-[10px] font-bold text-green-700 flex items-center bg-green-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
              +7.3% Performance
            </span>
          </div>
        </div>
        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 sm:gap-1 p-3 sm:p-0 bg-blue-50/50 sm:bg-transparent rounded-xl sm:rounded-none">
          <div className="flex items-center gap-2 text-xs">
            <Award className="h-4 w-4 text-amber-500" />
            <span className="font-bold text-gray-600">Best: <span className="text-gray-900 font-black">{contextInfo.topPerformer}</span></span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <TrendingUp className="h-4 w-4 text-[#1D4F6D]" />
            <span className="font-bold text-gray-600">Avg: <span className="text-gray-900 font-black">{contextInfo.avgCompletion}</span></span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-4 px-6 pb-4">
        <div className="relative flex mb-4">
          {/* Y-Axis Label */}
          <div className="flex items-center justify-center -rotate-90 origin-center absolute -left-6 top-[45%] -translate-y-1/2">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest whitespace-nowrap">
              {contextInfo.y}
            </span>
          </div>

          {/* Chart */}
          <div className="flex-1 ml-2">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data} margin={{ top: 20, right: 20, left: 10, bottom: 10 }}>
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
                  cursor={{ fill: 'transparent' }}
                  animationDuration={200}
                  animationEasing="ease-out"
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-xl bg-white p-4 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">{payload[0].payload.name}</p>
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-[#1D4F6D]" />
                            <span className="font-black text-2xl text-gray-900">{payload[0].value}%</span>
                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">+1.25%</span>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="value" radius={[6, 6, 6, 6]} barSize={32}>
                  {data.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill="url(#activeGradient)"
                      className="transition-all duration-300 hover:opacity-80 cursor-pointer"
                    />
                  ))}
                </Bar>
                <defs>
                  <linearGradient id="activeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2A6B92" />
                    <stop offset="100%" stopColor="#1D4F6D" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>

            {/* X-Axis Label */}
            <div className="flex items-center justify-center mt-1">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                {contextInfo.x}
              </span>
            </div>
          </div>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-transparent border border-emerald-100/50 text-center">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Peak Value</p>
            <p className="text-2xl font-black text-emerald-600">{maxValue}%</p>
          </div>
          <div className="p-3 rounded-xl bg-gradient-to-br from-blue-50 to-transparent border border-blue-100/50 text-center">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Trend</p>
            <p className="text-lg font-black text-[#1D4F6D]">{contextInfo.trend}</p>
          </div>
          <div className="p-3 rounded-xl bg-gradient-to-br from-red-50 to-transparent border border-red-100/50 text-center">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Low Point</p>
            <p className="text-2xl font-black text-red-600">{minValue}%</p>
          </div>
        </div>

        {/* AI Insights Section */}
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/50 border border-blue-100/50">
            <div className="h-8 w-8 rounded-lg bg-[#1D4F6D] flex items-center justify-center shrink-0">
              <Info className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-black text-[#1D4F6D] mb-1">Chart Analysis - {contextInfo.period}</p>
              <p className="text-[11px] text-gray-600 font-medium leading-relaxed">
                This chart tracks project completion percentages over time. The Y-axis represents completion percentage (0-100%),
                while the X-axis shows the time period ({contextInfo.x.toLowerCase()}). Higher bars indicate stronger performance.
                Hover over bars for detailed metrics.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100/50">
            <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center shrink-0">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-black text-emerald-700 mb-1">Key Insight</p>
              <p className="text-[11px] text-gray-600 font-medium leading-relaxed">
                {contextInfo.insight}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50/50 border border-amber-100/50">
            <div className="h-8 w-8 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
              <AlertTriangle className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-black text-amber-700 mb-1">Action Recommended</p>
              <p className="text-[11px] text-gray-600 font-medium leading-relaxed">
                {contextInfo.recommendation}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}