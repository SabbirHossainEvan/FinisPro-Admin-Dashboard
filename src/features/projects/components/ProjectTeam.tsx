import { Card, CardContent } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Mail, Phone, MoreHorizontal, Shield, HardHat, Hammer, Ruler } from 'lucide-react';

const teamMembers = [
    {
        id: 1,
        name: 'Sarah Connor',
        role: 'Project Manager',
        email: 'sarah.c@finis.com',
        phone: '+1 (555) 012-3456',
        avatar: 'https://i.pravatar.cc/150?u=sarah',
        status: 'Active',
        level: 'L5',
        icon: Shield,
        color: 'bg-blue-50 text-blue-600',
    },
    {
        id: 2,
        name: 'John Doe',
        role: 'Safety Lead',
        email: 'john.d@finis.com',
        phone: '+1 (555) 012-3457',
        avatar: 'https://i.pravatar.cc/150?u=john',
        status: 'In Field',
        level: 'L4',
        icon: HardHat,
        color: 'bg-orange-50 text-orange-600',
    },
    {
        id: 3,
        name: 'Mike Ross',
        role: 'Site Engineer',
        email: 'mike.r@finis.com',
        phone: '+1 (555) 012-3458',
        avatar: 'https://i.pravatar.cc/150?u=mike',
        status: 'Active',
        level: 'L3',
        icon: Ruler,
        color: 'bg-green-50 text-green-600',
    },
    {
        id: 4,
        name: 'Rachel Zane',
        role: 'Lead Installer',
        email: 'rachel.z@finis.com',
        phone: '+1 (555) 012-3459',
        avatar: 'https://i.pravatar.cc/150?u=rachel',
        status: 'On Break',
        level: 'L4',
        icon: Hammer,
        color: 'bg-purple-50 text-purple-600',
    }
];

export function ProjectTeam() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
                <Card key={member.id} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-0">
                        <div className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="relative">
                                    <img
                                        src={member.avatar}
                                        alt={member.name}
                                        className="h-16 w-16 rounded-2xl object-cover ring-4 ring-gray-50"
                                    />
                                    <div className={`absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white ${member.status === 'Active' ? 'bg-green-500' :
                                        member.status === 'In Field' ? 'bg-blue-500' : 'bg-gray-400'
                                        }`} />
                                </div>
                                <button className="text-gray-400 hover:text-gray-600">
                                    <MoreHorizontal className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="mt-4">
                                <div className="flex items-center gap-2">
                                    <h4 className="text-lg font-bold text-gray-900">{member.name}</h4>
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">
                                        {member.level}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 mt-0.5">{member.role}</p>
                            </div>

                            <div className="mt-4 flex items-center gap-2">
                                <div className={`p-1.5 rounded-lg ${member.color}`}>
                                    <member.icon className="h-4 w-4" />
                                </div>
                                <span className="text-xs font-semibold text-gray-700">Project Specific Role</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 p-4 bg-gray-50/50 flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1 bg-white border-gray-100 hover:bg-gray-50 text-gray-600">
                                <Mail className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 bg-white border-gray-100 hover:bg-gray-50 text-gray-600">
                                <Phone className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}

            <button className="h-full min-h-[250px] rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 hover:bg-gray-50 hover:border-blue-400 transition-all group">
                <div className="p-3 rounded-full bg-gray-50 group-hover:bg-blue-50 transition-colors">
                    <Shield className="h-6 w-6 text-gray-400 group-hover:text-blue-500" />
                </div>
                <p className="text-sm font-bold text-gray-500 group-hover:text-blue-600">Add Team Member</p>
            </button>
        </div>
    );
}
