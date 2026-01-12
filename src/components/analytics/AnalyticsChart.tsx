import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Download } from 'lucide-react';
interface AnalyticsChartProps {
  title: string;
  type: 'line' | 'bar' | 'pie' | 'area';
  data: any[];
  dataKeys: {
    key: string;
    color: string;
    name?: string;
  }[];
  xAxisKey?: string;
  height?: number;
}
export function AnalyticsChart({
  title,
  type,
  data,
  dataKeys,
  xAxisKey = 'name',
  height = 300
}: AnalyticsChartProps) {
  const renderChart = () => {
    switch (type) {
      case 'line':
        return <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey={xAxisKey} axisLine={false} tickLine={false} dy={10} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{
            borderRadius: '8px',
            border: 'none',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
          }} />
            <Legend />
            {dataKeys.map(k => <Line key={k.key} type="monotone" dataKey={k.key} stroke={k.color} strokeWidth={2} dot={false} name={k.name || k.key} />)}
          </LineChart>;
      case 'bar':
        return <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey={xAxisKey} axisLine={false} tickLine={false} dy={10} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{
            borderRadius: '8px',
            border: 'none',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
          }} />
            <Legend />
            {dataKeys.map(k => <Bar key={k.key} dataKey={k.key} fill={k.color} radius={[4, 4, 0, 0]} name={k.name || k.key} />)}
          </BarChart>;
      case 'area':
        return <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey={xAxisKey} axisLine={false} tickLine={false} dy={10} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{
            borderRadius: '8px',
            border: 'none',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
          }} />
            <Legend />
            {dataKeys.map(k => <Area key={k.key} type="monotone" dataKey={k.key} stroke={k.color} fill={k.color} fillOpacity={0.2} name={k.name || k.key} />)}
          </AreaChart>;
      case 'pie':
        return <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey={dataKeys[0].key}>
              {data.map((entry, index) => <Cell key={`cell-${index}`} fill={dataKeys[index % dataKeys.length].color} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>;
      default:
        return null;
    }
  };
  return <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{title}</CardTitle>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400">
          <Download className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div style={{
        height
      }}>
          <ResponsiveContainer width="100%" height="100%">
            {renderChart() || <div />}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>;
}