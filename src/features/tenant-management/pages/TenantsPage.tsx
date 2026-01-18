import { useState } from 'react';
import { Plus, Search, Building2, Users, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Badge } from '@/shared/components/ui/Badge';
import { Table } from '@/shared/components/ui/Table';
import { Select } from '@/shared/components/ui/Select';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar';
import { mockTenants } from '@/services/mock/mockData';
import { Tenant } from '@/shared/types';
import { getStatusColor } from '@/shared/utils';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import { TenantBrandingModal } from '@/shared/components/layout/TenantBrandingModal';

export function TenantsPage() {
    const [tenants] = useState<Tenant[]>(mockTenants);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
    const [isBrandingModalOpen, setIsBrandingModalOpen] = useState(false);

    const filteredTenants = tenants.filter(tenant => {
        const matchesSearch = tenant.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || tenant.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            <PageHeader
                title="Tenant Management"
                description="Manage tenant accounts and subscriptions"
                icon={Building2}
            >
                <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Tenant
                </Button>
            </PageHeader>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Total Tenants</div>
                            <div className="text-3xl font-bold text-gray-900 mt-2">{tenants.length}</div>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Active</div>
                            <div className="text-3xl font-bold text-green-600 mt-2">
                                {tenants.filter(t => t.status === 'active').length}
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Total Users</div>
                            <div className="text-3xl font-bold text-purple-600 mt-2">
                                {tenants.reduce((sum, t) => sum + t.userCount, 0)}
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                            <Users className="w-6 h-6 text-purple-600" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Total Companies</div>
                            <div className="text-3xl font-bold text-blue-600 mt-2">
                                {tenants.reduce((sum, t) => sum + t.companyCount, 0)}
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Building2 className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Filters */}
            <Card className="p-6">
                <div className="flex gap-4">
                    <div className="flex-1">
                        <Input
                            placeholder="Search tenants..."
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
                            { value: 'trial', label: 'Trial' },
                            { value: 'suspended', label: 'Suspended' }
                        ]}
                    />
                    <Link to="/subscription-plans">
                        <Button variant="outline">
                            <DollarSign className="w-4 h-4 mr-2" />
                            Manage Plans
                        </Button>
                    </Link>
                </div>
            </Card>

            {/* Tenants Table */}
            <Card>
                <div className="p-6 border-b">
                    <h3 className="text-lg font-semibold">All Tenants</h3>
                </div>
                <Table
                    data={filteredTenants}
                    columns={[
                        {
                            key: 'name',
                            header: 'Tenant Organization',
                            render: (tenant) => (
                                <Link to={`/tenants/${tenant.id}`} className="flex items-center gap-3 group">
                                    <Avatar className="h-10 w-10 rounded-xl border-2 border-white shadow-sm group-hover:shadow-md transition-all">
                                        <AvatarImage src={tenant.logo} />
                                        <AvatarFallback className="bg-blue-50 text-blue-700 font-bold rounded-xl">
                                            {tenant.name.charAt(0)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{tenant.name}</div>
                                        <div className="text-[11px] font-medium text-gray-400">
                                            Joined {new Date(tenant.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                </Link>
                            )
                        },
                        {
                            key: 'subscriptionPlan',
                            header: 'Subscription Plan',
                            render: (tenant) => <Badge variant="default">{tenant.subscriptionPlan}</Badge>
                        },
                        {
                            key: 'companyCount',
                            header: 'Companies',
                            render: (tenant) => <span className="font-semibold">{tenant.companyCount}</span>
                        },
                        {
                            key: 'userCount',
                            header: 'Users',
                            render: (tenant) => <span className="font-semibold">{tenant.userCount}</span>
                        },
                        {
                            key: 'domain',
                            header: 'Domain',
                            render: (tenant) => <span className="text-sm text-gray-600">{tenant.domain || '-'}</span>
                        },
                        {
                            key: 'status',
                            header: 'Status',
                            render: (tenant) => (
                                <Badge className={getStatusColor(tenant.status)}>
                                    {tenant.status}
                                </Badge>
                            )
                        },
                        {
                            key: 'actions',
                            header: 'Actions',
                            render: (tenant) => (
                                <div className="flex items-center gap-2">
                                    <Link to={`/tenants/${tenant.id}`}>
                                        <Button size="sm" variant="outline">View</Button>
                                    </Link>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => {
                                            setSelectedTenant(tenant);
                                            setIsBrandingModalOpen(true);
                                        }}
                                    >
                                        Configure
                                    </Button>
                                </div>
                            )
                        }
                    ]}
                />
            </Card>

            <TenantBrandingModal
                isOpen={isBrandingModalOpen}
                onClose={() => setIsBrandingModalOpen(false)}
                tenant={selectedTenant}
            />
        </div>
    );
}
