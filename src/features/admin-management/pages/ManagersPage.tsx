import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Building2, Briefcase } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import { Input } from '@/shared/components/ui/Input';
import { Badge } from '@/shared/components/ui/Badge';
import { Table, Column } from '@/shared/components/ui/Table';
import { Select } from '@/shared/components/ui/Select';
import { mockManagers } from '@/services/mock/mockData';
import { Manager } from '@/shared/types';
import { getStatusColor } from '@/shared/utils';
import { AddManagerModal } from '../components/AddManagerModal';

export function ManagersPage() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [managers] = useState<Manager[]>(mockManagers);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredManagers = managers.filter(manager => {
        const matchesSearch = manager.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            manager.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || manager.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <PageHeader
                title="Manager Management"
                description="Manage managers and their assignments"
                icon={Briefcase}
            >
                <Button onClick={() => setIsAddModalOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Manager
                </Button>
            </PageHeader>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                    <div className="text-sm text-gray-600">Total Managers</div>
                    <div className="text-3xl font-bold text-gray-900 mt-2">{managers.length}</div>
                </Card>
                <Card className="p-6">
                    <div className="text-sm text-gray-600">Active</div>
                    <div className="text-3xl font-bold text-green-600 mt-2">
                        {managers.filter(m => m.status === 'active').length}
                    </div>
                </Card>
                <Card className="p-6">
                    <div className="text-sm text-gray-600">Total Projects Managed</div>
                    <div className="text-3xl font-bold text-blue-600 mt-2">
                        {managers.reduce((sum, m) => sum + m.assignedProjects.length, 0)}
                    </div>
                </Card>
            </div>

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
                            { value: 'inactive', label: 'Inactive' }
                        ]}
                    />
                </div>
            </Card>

            {/* Managers Table */}
            <Card>
                <ManagerTable data={filteredManagers} />
            </Card>

            <AddManagerModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />
        </div>
    );
}

function ManagerTable({ data }: { data: Manager[] }) {
    const navigate = useNavigate();
    const columns: Column<Manager>[] = [
        {
            key: 'name',
            header: 'Manager',
            render: (row) => (
                <div className="flex items-center gap-3">
                    {row.avatar ? (
                        <img src={row.avatar} alt={row.name} className="w-10 h-10 rounded-full" />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                            <span className="text-purple-600 font-semibold">
                                {row.name.split(' ').map(n => n[0]).join('')}
                            </span>
                        </div>
                    )}
                    <div>
                        <div className="font-medium">{row.name}</div>
                        <div className="text-sm text-gray-500">{row.email}</div>
                    </div>
                </div>
            )
        },
        {
            key: 'contact',
            header: 'Contact',
            render: (row) => <div className="text-sm text-gray-600">{row.phone}</div>
        },
        {
            key: 'assignedCompanies',
            header: 'Assigned Companies',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{row.assignedCompanies.length}</span>
                    <span className="text-gray-500">companies</span>
                </div>
            )
        },
        {
            key: 'assignedProjects',
            header: 'Assigned Projects',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{row.assignedProjects.length}</span>
                    <span className="text-gray-500">projects</span>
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
            key: 'actions',
            header: 'Actions',
            render: (row) => (
                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <Button size="sm" variant="outline">Edit</Button>
                    <Button size="sm" variant="outline">Assign</Button>
                </div>
            )
        }
    ];

    return <Table columns={columns} data={data} onRowClick={(row) => navigate(`/managers/${row.id}`)} />;
}
