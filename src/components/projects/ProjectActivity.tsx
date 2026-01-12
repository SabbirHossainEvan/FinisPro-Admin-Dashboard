import { Card, CardContent } from '../ui/Card';
import {
    CheckCircle2,
    AlertCircle,
    MessageSquare,
    Users,
    Image as ImageIcon
} from 'lucide-react';

const activityData = [
    {
        id: 1,
        type: 'milestone',
        title: 'Foundation Phase Completed',
        description: 'All structural foundation work for Sector A has been verified and signed off.',
        user: 'Sarah Connor',
        userRole: 'Project Manager',
        time: '2 hours ago',
        icon: CheckCircle2,
        color: 'text-green-600',
        bg: 'bg-green-50',
    },
    {
        id: 2,
        type: 'upload',
        title: 'New Site Photos Uploaded',
        description: 'Updated progress photos for the main site entrance and excavation area.',
        user: 'John Doe',
        userRole: 'Safety Lead',
        time: '5 hours ago',
        icon: ImageIcon,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
        hasAttachment: true,
    },
    {
        id: 3,
        type: 'alert',
        title: 'Budget Variance Alert',
        description: 'Material costs for steel reinforcement exceeded estimates by 12.5%.',
        user: 'Finance System',
        userRole: 'Automated',
        time: 'Yesterday at 4:30 PM',
        icon: AlertCircle,
        color: 'text-red-600',
        bg: 'bg-red-50',
    },
    {
        id: 4,
        type: 'comment',
        title: 'Technical Clarification',
        description: 'Responded to the query regarding electrical conduits in the basement.',
        user: 'Mike Ross',
        userRole: 'Site Engineer',
        time: 'Oct 20, 2024',
        icon: MessageSquare,
        color: 'text-purple-600',
        bg: 'bg-purple-50',
    },
    {
        id: 5,
        type: 'update',
        title: 'Workforce Onboarding',
        description: 'Added 12 new installers to the sector B ventilation team.',
        user: 'Rachel Zane',
        userRole: 'Lead Installer',
        time: 'Oct 19, 2024',
        icon: Users,
        color: 'text-orange-600',
        bg: 'bg-orange-50',
    }
];

export function ProjectActivity() {
    return (
        <div className="max-w-4xl mx-auto py-4">
            <div className="relative">
                {/* Vertical Timeline Line */}
                <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-100 md:left-1/2" />

                <div className="space-y-12">
                    {activityData.map((item, index) => (
                        <div key={item.id} className="relative group">
                            {/* Timeline Dot */}
                            <div className="absolute left-8 top-6 -translate-x-1/2 z-10 md:left-1/2">
                                <div className={`p-2 rounded-full ${item.bg} ring-4 ring-white shadow-sm transition-transform group-hover:scale-110`}>
                                    <item.icon className={`h-5 w-5 ${item.color}`} />
                                </div>
                            </div>

                            {/* Content Card */}
                            <div className={`ml-20 md:ml-0 md:w-[45%] ${index % 2 === 0 ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'}`}>
                                <Card className="hover:shadow-md transition-all duration-300 border-gray-100">
                                    <CardContent className="p-5">
                                        <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{item.time}</span>
                                            <h4 className="text-lg font-bold text-gray-900 mt-1">{item.title}</h4>
                                            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                                                {item.description}
                                            </p>

                                            {item.hasAttachment && (
                                                <div className="mt-3 grid grid-cols-2 gap-2 w-full">
                                                    <div className="h-16 rounded-lg bg-gray-100 animate-pulse" />
                                                    <div className="h-16 rounded-lg bg-gray-100 animate-pulse" />
                                                </div>
                                            )}

                                            <div className={`mt-4 flex items-center gap-2 pt-4 border-t border-gray-50 md:w-full ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                                                <div className="h-6 w-6 rounded-full bg-gray-100 border border-gray-200" />
                                                <div className="text-left">
                                                    <p className="text-xs font-bold text-gray-900 leading-none">{item.user}</p>
                                                    <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-tighter">{item.userRole}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
