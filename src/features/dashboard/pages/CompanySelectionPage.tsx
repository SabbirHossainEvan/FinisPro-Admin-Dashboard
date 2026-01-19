import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Plus, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar';
import { mockCompanies } from '@/services/mock/mockData';
import { SEO } from '@/shared/components/seo/SEO';

export function CompanySelectionPage() {
    const navigate = useNavigate();
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const handleCompanySelect = (companyId: string) => {
        navigate(`/companies/${companyId}`);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
            <SEO title="Select Company" description="Choose a company to manage." />

            <div className="w-full max-w-5xl space-y-12">
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center justify-center p-4 bg-white rounded-2xl shadow-sm mb-4">
                        <img src="/finis 1.svg" alt="FinisPro" className="h-10 w-auto" />
                    </div>
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Select Organization</h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Choose the company you want to manage or access the Super Admin dashboard for global oversight.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockCompanies.map((company) => (
                        <div
                            key={company.id}
                            className="relative group perspective"
                            onMouseEnter={() => setHoveredId(company.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            <Card
                                className={`h-full p-8 cursor-pointer transition-all duration-300 border-2 ${hoveredId === company.id
                                        ? 'border-indigo-500 shadow-xl -translate-y-2'
                                        : 'border-transparent shadow-sm hover:border-gray-200'
                                    }`}
                                onClick={() => handleCompanySelect(company.id)}
                            >
                                <div className="flex flex-col items-center text-center space-y-6">
                                    <Avatar className="h-24 w-24 rounded-2xl shadow-lg ring-4 ring-gray-50">
                                        <AvatarImage src={company.logo} />
                                        <AvatarFallback className="text-2xl font-bold bg-indigo-50 text-indigo-600">
                                            {company.name.substring(0, 2).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>

                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold text-gray-900">{company.name}</h3>
                                        <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                                            <Building2 className="h-4 w-4" />
                                            <span>{company.industry || 'Construction'}</span>
                                        </div>
                                    </div>

                                    <div className="w-full pt-6 border-t border-gray-100 flex items-center justify-between text-sm">
                                        <span className="font-semibold text-gray-400">{company.projectCount} Projects</span>
                                        <span className="flex items-center gap-1 text-indigo-600 font-bold group-hover:underline">
                                            Enter
                                            <ArrowRight className="h-4 w-4" />
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    ))}

                    {/* Add New Company Card */}
                    <Card className="h-full min-h-[300px] border-2 border-dashed border-gray-200 bg-gray-50/50 hover:bg-white hover:border-indigo-300 hover:shadow-lg transition-all cursor-pointer flex flex-col items-center justify-center gap-4 group text-gray-400 hover:text-indigo-600">
                        <div className="h-16 w-16 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center group-hover:border-indigo-200 group-hover:scale-110 transition-all">
                            <Plus className="h-8 w-8" />
                        </div>
                        <span className="font-bold text-lg">Register New Company</span>
                    </Card>
                </div>

                <div className="flex justify-center pt-8">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/global-dashboard')}
                        className="gap-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 px-6 py-3 rounded-full"
                    >
                        <ShieldCheck className="h-4 w-4" />
                        Access Super Admin Dashboard
                    </Button>
                </div>
            </div>
        </div>
    );
}
