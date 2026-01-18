import { useState } from 'react';
import { Plus, Search, Filter, Mail, Phone, Check, X, MoreVertical, Users } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import { Input } from '@/shared/components/ui/Input';
import { Badge } from '@/shared/components/ui/Badge';
import { Table } from '@/shared/components/ui/Table';
import { Modal } from '@/shared/components/ui/Modal';
import { Select } from '@/shared/components/ui/Select';
import { mockAdmins, mockInvitations } from '@/services/mock/mockData';
import { Admin, Invitation } from '@/shared/types';
import { getStatusColor } from '@/shared/utils';
import { useNavigate } from 'react-router-dom';
import { Column } from '@/shared/components/ui/Table';

export function AdminsPage() {
    const [admins] = useState<Admin[]>(mockAdmins);
    const [invitations] = useState<Invitation[]>(mockInvitations);
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredAdmins = admins.filter(admin => {
        const matchesSearch = admin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            admin.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || admin.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleApprove = (adminId: string) => {
        console.log('Approving admin:', adminId);
        // In real app, call API to approve admin
    };

    const handleDisable = (adminId: string) => {
        console.log('Disabling admin:', adminId);
        // In real app, call API to disable admin
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <PageHeader
                title="Admin Management"
                description="Manage administrator accounts and invitations"
                icon={Users}
            >
                <Button onClick={() => setShowInviteModal(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Invite Admin
                </Button>
            </PageHeader>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="p-6">
                    <div className="text-sm text-gray-600">Total Admins</div>
                    <div className="text-3xl font-bold text-gray-900 mt-2">{admins.length}</div>
                </Card>
                <Card className="p-6">
                    <div className="text-sm text-gray-600">Active</div>
                    <div className="text-3xl font-bold text-green-600 mt-2">
                        {admins.filter(a => a.status === 'active').length}
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="text-sm text-gray-600">Pending Approval</div>
                    <div className="text-3xl font-bold text-yellow-600 mt-2">
                        {admins.filter(a => a.status === 'pending').length}
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="text-sm text-gray-600">Pending Invitations</div>
                    <div className="text-3xl font-bold text-blue-600 mt-2">
                        {invitations.filter(i => i.status === 'pending').length}
                    </div>
                </Card>
            </div>

            {/* Pending Invitations */}
            {invitations.filter(i => i.status === 'pending').length > 0 && (
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Pending Invitations</h3>
                    <div className="space-y-3">
                        {invitations.filter(i => i.status === 'pending').map(invitation => (
                            <div key={invitation.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-4">
                                    {invitation.email ? (
                                        <div className="flex items-center gap-2">
                                            <Mail className="w-4 h-4 text-gray-400" />
                                            <span className="font-medium">{invitation.email}</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-gray-400" />
                                            <span className="font-medium">{invitation.phone}</span>
                                        </div>
                                    )}
                                    <Badge variant="secondary">{invitation.role}</Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-600">
                                        Expires {new Date(invitation.expiresAt).toLocaleDateString()}
                                    </span>
                                    <Button size="sm" variant="outline">Resend</Button>
                                    <Button size="sm" variant="outline">Cancel</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Filters */}
            <Card className="p-6">
                <div className="flex gap-4">
                    <div className="flex-1">
                        <Input
                            placeholder="Search by name or email..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            startIcon={<Search className="w-4 h-4" />}
                        />
                    </div>
                    <Select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-48"
                        options={[
                            { value: 'all', label: 'All Status' },
                            { value: 'active', label: 'Active' },
                            { value: 'pending', label: 'Pending' },
                            { value: 'disabled', label: 'Disabled' }
                        ]}
                    />
                    <Button variant="outline">
                        <Filter className="w-4 h-4 mr-2" />
                        More Filters
                    </Button>
                </div>
            </Card>

            {/* Admins Table */}
            <Card>
                <AdminTable data={filteredAdmins} onApprove={handleApprove} onDisable={handleDisable} />
            </Card>

            {/* Invite Modal */}
            <InviteAdminModal open={showInviteModal} onClose={() => setShowInviteModal(false)} />
        </div>
    );
}

function AdminTable({ data, onApprove, onDisable }: { data: Admin[], onApprove: (id: string) => void, onDisable: (id: string) => void }) {
    const navigate = useNavigate();
    const columns: Column<Admin>[] = [
        {
            key: 'name',
            header: 'Admin',
            render: (row) => (
                <div className="flex items-center gap-3">
                    {row.avatar ? (
                        <img src={row.avatar} alt={row.name} className="w-10 h-10 rounded-full" />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-blue-600 font-semibold">
                                {row.name.split(' ').map(n => n[0]).join('')}
                            </span>
                        </div>
                    )}
                    <div>
                        <div className="font-medium text-gray-900">{row.name}</div>
                        <div className="text-sm text-gray-500">{row.email}</div>
                    </div>
                </div>
            )
        },
        {
            key: 'role',
            header: 'Role',
            render: (row) => (
                <Badge variant={row.role === 'super_admin' ? 'default' : 'secondary'}>
                    {row.role.replace('_', ' ')}
                </Badge>
            )
        },
        {
            key: 'contact',
            header: 'Contact',
            render: (row) => (
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-3 h-3 text-gray-400" />
                        {row.email}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-3 h-3 text-gray-400" />
                        {row.phone}
                    </div>
                </div>
            )
        },
        {
            key: 'status',
            header: 'Status',
            render: (row) => (
                <Badge className={getStatusColor(row.status)}>
                    {row.status}
                </Badge>
            )
        },
        {
            key: 'lastLogin',
            header: 'Last Login',
            render: (row) => (
                <span className="text-sm text-gray-600">
                    {row.lastLogin ? new Date(row.lastLogin).toLocaleString() : 'Never'}
                </span>
            )
        },
        {
            key: 'actions',
            header: 'Actions',
            render: (row) => (
                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {row.status === 'pending' && (
                        <>
                            <Button size="sm" onClick={() => onApprove(row.id)}>
                                <Check className="w-4 h-4 mr-1" />
                                Approve
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => onDisable(row.id)}>
                                <X className="w-4 h-4 mr-1" />
                                Deny
                            </Button>
                        </>
                    )}
                    {row.status === 'active' && (
                        <Button size="sm" variant="outline" onClick={() => onDisable(row.id)}>
                            Disable
                        </Button>
                    )}
                    <Button size="sm" variant="ghost">
                        <MoreVertical className="w-4 h-4" />
                    </Button>
                </div>
            )
        }
    ];

    return <Table columns={columns} data={data} onRowClick={(row) => navigate(`/admins/${row.id}`)} />;
}

function InviteAdminModal({ open, onClose }: { open: boolean; onClose: () => void }) {
    const [inviteMethod, setInviteMethod] = useState<'email' | 'phone'>('email');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [role, setRole] = useState('admin');

    const handleInvite = () => {
        console.log('Inviting:', { inviteMethod, email, phone, role });
        // In real app, call API to send invitation
        onClose();
    };

    return (
        <Modal isOpen={open} onClose={onClose} title="Invite Administrator">
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Invitation Method</label>
                    <div className="flex gap-4">
                        <Button
                            variant={inviteMethod === 'email' ? 'default' : 'outline'}
                            onClick={() => setInviteMethod('email')}
                            className="flex-1"
                        >
                            <Mail className="w-4 h-4 mr-2" />
                            Email
                        </Button>
                        <Button
                            variant={inviteMethod === 'phone' ? 'default' : 'outline'}
                            onClick={() => setInviteMethod('phone')}
                            className="flex-1"
                        >
                            <Phone className="w-4 h-4 mr-2" />
                            Phone
                        </Button>
                    </div>
                </div>

                {inviteMethod === 'email' ? (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <Input
                            type="email"
                            placeholder="admin@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                ) : (
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                        <Input
                            type="tel"
                            placeholder="+1-XXX-XXX-XXXX"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                    <Select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        options={[
                            { value: 'admin', label: 'Admin' },
                            { value: 'manager', label: 'Manager' }
                        ]}
                    />
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleInvite}>Send Invitation</Button>
                </div>
            </div>
        </Modal>
    );
}
