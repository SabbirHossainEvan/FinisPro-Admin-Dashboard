import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Calendar, Shield, Activity } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Badge } from '@/shared/components/ui/Badge';
import { Tabs } from '@/shared/components/ui/Tabs';
import { mockAdmins } from '@/services/mock/mockData';
import { getStatusColor } from '@/shared/utils';

export function AdminDetailPage() {
    const { id } = useParams<{ id: string }>();
    const admin = mockAdmins.find(a => a.id === id);
    const [activeTab, setActiveTab] = useState('overview');

    if (!admin) {
        return <div>Admin not found</div>;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/admins">
                    <Button variant="ghost" size="sm">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Go Back
                    </Button>
                </Link>
            </div>

            {/* Profile Card */}
            <Card className="p-8">
                <div className="flex items-start gap-6">
                    {admin.avatar ? (
                        <img src={admin.avatar} alt={admin.name} className="w-24 h-24 rounded-full" />
                    ) : (
                        <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-blue-600 font-semibold text-2xl">
                                {admin.name.split(' ').map((n: string) => n[0]).join('')}
                            </span>
                        </div>
                    )}
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-3xl font-bold text-gray-900">{admin.name}</h1>
                            <Badge className={getStatusColor(admin.status)}>{admin.status}</Badge>
                            <Badge variant={admin.role === 'super_admin' ? 'default' : 'secondary'}>
                                {admin.role.replace('_', ' ')}
                            </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="flex items-center gap-2 text-gray-600">
                                <Mail className="w-4 h-4" />
                                {admin.email}
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Phone className="w-4 h-4" />
                                {admin.phone}
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="w-4 h-4" />
                                Joined {new Date(admin.createdAt).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Activity className="w-4 h-4" />
                                Last login: {admin.lastLogin ? new Date(admin.lastLogin).toLocaleString() : 'Never'}
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button>Edit Profile</Button>
                        {admin.status === 'active' ? (
                            <Button variant="outline">Disable Account</Button>
                        ) : (
                            <Button>Enable Account</Button>
                        )}
                    </div>
                </div>
            </Card>

            {/* Tabs */}
            <Tabs
                tabs={[
                    { id: 'overview', label: 'Overview' },
                    { id: 'permissions', label: 'Permissions' },
                    { id: 'activity', label: 'Activity History' }
                ]}
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />

            {/* Overview Tab */}
            {activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Shield className="w-5 h-5" />
                            Permissions
                        </h3>
                        <div className="space-y-2">
                            {admin.permissions.map((permission: string) => (
                                <div key={permission} className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                                    <span className="text-gray-700">{permission}</span>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Account Information</h3>
                        <div className="space-y-3">
                            <div>
                                <div className="text-sm text-gray-600">Account Status</div>
                                <div className="font-medium capitalize">{admin.status}</div>
                            </div>
                            <div>
                                <div className="text-sm text-gray-600">Role</div>
                                <div className="font-medium capitalize">{admin.role.replace('_', ' ')}</div>
                            </div>
                            <div>
                                <div className="text-sm text-gray-600">Created Date</div>
                                <div className="font-medium">{new Date(admin.createdAt).toLocaleDateString()}</div>
                            </div>
                        </div>
                    </Card>
                </div>
            )}

            {/* Permissions Tab */}
            {activeTab === 'permissions' && (
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Manage Permissions</h3>
                    <div className="space-y-4">
                        {[
                            'View Dashboard',
                            'Manage Projects',
                            'Manage Companies',
                            'Manage Workforce',
                            'View Reports',
                            'Manage Payroll',
                            'Approve Expenses',
                            'Manage Settings'
                        ].map((permission: string) => (
                            <div key={permission} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <span className="font-medium">{permission}</span>
                                <input type="checkbox" className="w-5 h-5" defaultChecked />
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Activity History Tab */}
            {activeTab === 'activity' && (
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        {[
                            { action: 'Logged in', time: '2026-01-09T05:30:00Z' },
                            { action: 'Approved expense #E123', time: '2026-01-08T18:45:00Z' },
                            { action: 'Updated project status', time: '2026-01-08T16:20:00Z' },
                            { action: 'Created new worker account', time: '2026-01-08T14:10:00Z' }
                        ].map((activity, index) => (
                            <div key={index} className="flex items-center justify-between py-3 border-b">
                                <span className="text-gray-700">{activity.action}</span>
                                <span className="text-sm text-gray-500">{new Date(activity.time).toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            )}
        </div>
    );
}
