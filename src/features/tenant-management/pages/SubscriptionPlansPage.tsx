import { useState } from 'react';
import { Plus, Edit, Trash2, DollarSign } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import { Badge } from '@/shared/components/ui/Badge';
import { mockSubscriptionPlans } from '@/services/mock/mockData';
import { SubscriptionPlan } from '@/shared/types';

export function SubscriptionPlansPage() {
    const [plans] = useState<SubscriptionPlan[]>(mockSubscriptionPlans);

    return (
        <div className="space-y-6">
            <PageHeader
                title="Subscription Plans"
                description="Manage subscription tiers and pricing"
                icon={DollarSign}
            >
                <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Plan
                </Button>
            </PageHeader>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map(plan => (
                    <Card key={plan.id} className={`p-6 ${!plan.active ? 'opacity-60' : ''}`}>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-2xl font-bold">{plan.name}</h3>
                            {plan.active ? (
                                <Badge className="bg-green-100 text-green-800">Active</Badge>
                            ) : (
                                <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>
                            )}
                        </div>

                        <div className="mb-6">
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-bold">${plan.price}</span>
                                <span className="text-gray-600">/ {plan.interval}</span>
                            </div>
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="text-sm font-semibold text-gray-700">Features:</div>
                            {plan.features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-2 text-sm">
                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t pt-4 mb-6 space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Companies:</span>
                                <span className="font-semibold">
                                    {plan.limits.companies === -1 ? 'Unlimited' : plan.limits.companies}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Projects:</span>
                                <span className="font-semibold">
                                    {plan.limits.projects === -1 ? 'Unlimited' : plan.limits.projects}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Users:</span>
                                <span className="font-semibold">
                                    {plan.limits.users === -1 ? 'Unlimited' : plan.limits.users}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Storage:</span>
                                <span className="font-semibold">{plan.limits.storage} GB</span>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="outline" className="flex-1">
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                            </Button>
                            <Button variant="outline">
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Total Plans</div>
                            <div className="text-3xl font-bold text-gray-900 mt-2">{plans.length}</div>
                        </div>
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Active Plans</div>
                            <div className="text-3xl font-bold text-green-600 mt-2">
                                {plans.filter(p => p.active).length}
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-gray-600">Average Price</div>
                            <div className="text-3xl font-bold text-purple-600 mt-2">
                                ${(plans.reduce((sum, p) => sum + p.price, 0) / plans.length).toFixed(0)}
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-purple-600" />
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
