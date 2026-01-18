import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { CheckCircle2, Clock, FileCheck, Users, Zap, AlertCircle, Target } from 'lucide-react';
import { cn } from '@/shared/utils';

interface SegmentedIndicatorProps {
    activeFilter: string;
}

export function SegmentedIndicator({ activeFilter }: SegmentedIndicatorProps) {
    const [hoveredSegment, setHoveredSegment] = useState<number | null>(null);

    const getValues = () => {
        switch (activeFilter) {
            case 'daily':
                return { active: 42, pending: 3, completed: 12, efficiency: 88.5, teamSize: 24, onTime: 95, atRisk: 2 };
            case 'weekly':
                return { active: 124, pending: 18, completed: 89, efficiency: 92.3, teamSize: 48, onTime: 88, atRisk: 5 };
            case 'yearly':
                return { active: 384, pending: 58, completed: 142, efficiency: 95.8, teamSize: 324, onTime: 92, atRisk: 12 };
            default: // monthly
                return { active: 324, pending: 42, completed: 218, efficiency: 96.5, teamSize: 142, onTime: 91, atRisk: 8 };
        }
    };

    const values = getValues();
    const total = values.active + values.pending + values.completed;

    const segments = [
        {
            label: 'Active Tasks',
            value: values.active,
            color: '#1D4F6D',
            lightColor: 'bg-[#1D4F6D]',
            bgOverlay: 'bg-blue-50',
            icon: Clock,
            details: `${values.active} tasks currently in progress across all projects`,
            trend: '+12%',
            trendPositive: true
        },
        {
            label: 'Pending Approvals',
            value: values.pending,
            color: '#3A86FF',
            lightColor: 'bg-blue-400',
            bgOverlay: 'bg-blue-50',
            icon: FileCheck,
            details: `${values.pending} items awaiting manager approval`,
            trend: '-8%',
            trendPositive: false
        },
        {
            label: 'Completed',
            value: values.completed,
            color: '#10B981',
            lightColor: 'bg-emerald-500',
            bgOverlay: 'bg-emerald-50',
            icon: CheckCircle2,
            details: `${values.completed} tasks successfully completed this period`,
            trend: '+24%',
            trendPositive: true
        },
    ];

    const getArcPath = (startPercent: number, endPercent: number) => {
        const radius = 90;
        const innerRadius = 65;
        const cx = 100;
        const cy = 100;

        const startAngle = (startPercent / 100) * 360 - 90;
        const endAngle = (endPercent / 100) * 360 - 90;

        const x1 = cx + radius * Math.cos((startAngle * Math.PI) / 180);
        const y1 = cy + radius * Math.sin((startAngle * Math.PI) / 180);
        const x2 = cx + radius * Math.cos((endAngle * Math.PI) / 180);
        const y2 = cy + radius * Math.sin((endAngle * Math.PI) / 180);

        const x3 = cx + innerRadius * Math.cos((endAngle * Math.PI) / 180);
        const y3 = cy + innerRadius * Math.sin((endAngle * Math.PI) / 180);
        const x4 = cx + innerRadius * Math.cos((startAngle * Math.PI) / 180);
        const y4 = cy + innerRadius * Math.sin((startAngle * Math.PI) / 180);

        const largeArc = endPercent - startPercent > 50 ? 1 : 0;

        return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`;
    };

    return (
        <Card className="h-full border-gray-100 shadow-sm rounded-3xl transition-all hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-gradient-to-br from-gray-50 via-white to-blue-50/30">
                <CardTitle className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">
                    Task Indicators
                </CardTitle>
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50" />
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-6 pb-6">
                {/* Segmented Circle - FIXED CONTAINER */}
                <div className="relative mb-6 w-[220px] h-[220px]">
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-purple-50 to-blue-100 rounded-full blur-3xl opacity-15" />

                    {/* SVG Container - Fixed size to prevent layout shift */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <svg width="220" height="220" viewBox="0 0 200 200" className="transform -rotate-90 drop-shadow-xl">
                            {(() => {
                                let cumulativePercent = 0;
                                return segments.map((segment, index) => {
                                    const percent = (segment.value / total) * 100;
                                    const startPercent = cumulativePercent;
                                    const endPercent = cumulativePercent + percent;
                                    cumulativePercent += percent;

                                    return (
                                        <g key={index}>
                                            <path
                                                d={getArcPath(startPercent, endPercent)}
                                                fill={segment.color}
                                                className="cursor-pointer"
                                                onMouseEnter={() => setHoveredSegment(index)}
                                                onMouseLeave={() => setHoveredSegment(null)}
                                                style={{
                                                    opacity: hoveredSegment === index ? 1 : 0.9,
                                                    transition: 'opacity 0.2s ease-out',
                                                }}
                                            />
                                        </g>
                                    );
                                });
                            })()}
                        </svg>
                    </div>

                    {/* Center Content - No pointer events to avoid blocking */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <div className="text-center p-4 rounded-full bg-white/80 backdrop-blur-sm">
                            <span className="text-5xl font-black bg-gradient-to-br from-[#1D4F6D] to-blue-600 bg-clip-text text-transparent leading-none block">
                                {total}
                            </span>
                            <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.15em] mt-2 block">
                                Total Tasks
                            </span>
                        </div>
                    </div>
                </div>

                {/* Hover Overlay - FIXED HEIGHT to prevent layout shift */}
                <div className="w-full h-[120px] mb-4">
                    {hoveredSegment !== null ? (
                        <div
                            className={cn(
                                "w-full h-full p-4 rounded-2xl shadow-2xl border-2",
                                segments[hoveredSegment].bgOverlay,
                                "border-white animate-in fade-in duration-200"
                            )}
                        >
                            <div className="flex items-start gap-4 h-full">
                                <div className={cn(
                                    "h-12 w-12 rounded-xl flex items-center justify-center relative overflow-hidden shrink-0",
                                    segments[hoveredSegment].lightColor,
                                    "text-white shadow-xl"
                                )}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                                    {(() => {
                                        const IconComponent = segments[hoveredSegment].icon;
                                        return <IconComponent className="h-6 w-6 relative z-10" />;
                                    })()}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="text-sm font-black text-gray-900 leading-none">
                                            {segments[hoveredSegment].label}
                                        </p>
                                        <span className={cn(
                                            "text-[10px] font-black px-2 py-0.5 rounded-md",
                                            segments[hoveredSegment].trendPositive
                                                ? "bg-emerald-100 text-emerald-700"
                                                : "bg-red-100 text-red-700"
                                        )}>
                                            {segments[hoveredSegment].trend}
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-gray-600 font-medium leading-snug mb-2 line-clamp-2">
                                        {segments[hoveredSegment].details}
                                    </p>
                                    <p className="text-3xl font-black text-gray-900 leading-none">
                                        {segments[hoveredSegment].value.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="w-full h-full"></div>
                    )}
                </div>

                {/* Performance Metrics Grid */}
                <div className="w-full grid grid-cols-2 gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-blue-50 to-transparent border border-blue-100/50 text-center">
                        <div className="flex items-center justify-center gap-1.5 mb-1">
                            <Zap className="h-3.5 w-3.5 text-[#1D4F6D]" />
                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Efficiency</p>
                        </div>
                        <p className="text-2xl font-black text-[#1D4F6D]">{values.efficiency}%</p>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-gray-50 to-transparent border border-gray-100/50 text-center">
                        <div className="flex items-center justify-center gap-1.5 mb-1">
                            <Users className="h-3.5 w-3.5 text-gray-600" />
                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Team Size</p>
                        </div>
                        <p className="text-2xl font-black text-gray-900">{values.teamSize}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-50 to-transparent border border-emerald-100/50 text-center">
                        <div className="flex items-center justify-center gap-1.5 mb-1">
                            <Target className="h-3.5 w-3.5 text-emerald-600" />
                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">On Time</p>
                        </div>
                        <p className="text-2xl font-black text-emerald-600">{values.onTime}%</p>
                    </div>
                    <div className="p-3 rounded-xl bg-gradient-to-br from-red-50 to-transparent border border-red-100/50 text-center">
                        <div className="flex items-center justify-center gap-1.5 mb-1">
                            <AlertCircle className="h-3.5 w-3.5 text-red-600" />
                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">At Risk</p>
                        </div>
                        <p className="text-2xl font-black text-red-600">{values.atRisk}</p>
                    </div>
                </div>

                {/* Legend - NO SCALE ANIMATIONS */}
                <div className="w-full space-y-2">
                    {segments.map((segment, i) => (
                        <div
                            key={i}
                            className={cn(
                                "flex items-center justify-between p-3 rounded-xl cursor-pointer border relative overflow-hidden group",
                                "transition-colors duration-150 ease-out",
                                hoveredSegment === i
                                    ? cn(segment.bgOverlay, "border-gray-200 shadow-md")
                                    : "bg-gray-50/30 border-transparent hover:bg-gray-50 hover:border-gray-100"
                            )}
                            onMouseEnter={() => setHoveredSegment(i)}
                            onMouseLeave={() => setHoveredSegment(null)}
                        >
                            <div className={cn(
                                "absolute left-0 top-0 bottom-0 w-1 transition-opacity duration-150",
                                segment.lightColor,
                                hoveredSegment === i ? "opacity-100" : "opacity-0"
                            )} />
                            <div className="flex items-center gap-2.5 pl-1">
                                <div className={cn(
                                    "h-3 w-3 rounded-full shadow-lg",
                                    segment.lightColor
                                )} />
                                <span className="text-xs font-bold text-gray-700">{segment.label}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={cn(
                                    "text-[9px] font-black px-1.5 py-0.5 rounded",
                                    segment.trendPositive ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
                                )}>
                                    {segment.trend}
                                </span>
                                <span className="text-sm font-black text-gray-900">
                                    {segment.value.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
