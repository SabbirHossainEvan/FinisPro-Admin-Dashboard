import { useState } from 'react';
import { LayoutGrid, Table2 } from 'lucide-react';
import { CompanyStats } from '../components/companies/CompanyStats';
import { CompanyFilters } from '../components/companies/CompanyFilters';
import { CompanyTable } from '../components/companies/CompanyTable';
import { CompanyCard } from '../components/companies/CompanyCard';
import { CompaniesHeader } from '../components/companies/CompaniesHeader';
import { CreateCompanyModal } from '../components/companies/CreateCompanyModal';
import { Company } from '../lib/types';
import { useCompanies } from '../context/CompanyContext';


export function CompaniesPage() {
  const { companies, addCompany } = useCompanies();
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('monthly');
  const [customDateRange, setCustomDateRange] = useState<{ start: Date; end: Date } | null>(null);

  const handleCreateCompany = (newCompanyData: Partial<Company>) => {
    const newCompany: Company = {
      id: `c${Date.now()}`,
      name: newCompanyData.name || 'New Company',
      description: newCompanyData.description || '',
      industry: newCompanyData.industry || 'Construction',
      status: 'active',
      annualRevenue: 0,
      location: newCompanyData.location || '',
      contact: {
        name: 'Admin',
        email: newCompanyData.contact?.email || '',
        phone: newCompanyData.contact?.phone || ''
      },
      address: newCompanyData.address || '',
      projectCount: 0,
      createdAt: new Date().toISOString(),
      logo: `https://ui-avatars.com/api/?name=${encodeURIComponent(newCompanyData.name || 'NC')}&background=random`
    };

    addCompany(newCompany);
    setIsCreateModalOpen(false);
  };

  // Filter Logic
  const filteredCompanies = companies.filter(company => {
    // 1. Search
    const matchesSearch = searchQuery === '' ||
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (company.location && company.location.toLowerCase().includes(searchQuery.toLowerCase()));

    // 2. Status
    const matchesStatus = statusFilter === 'all' || company.status === statusFilter;

    // 3. Industry
    const matchesIndustry = industryFilter === 'all' ||
      (company.industry && company.industry.toLowerCase() === industryFilter.toLowerCase());

    // 4. Time Filter
    let matchesTime = true;
    const now = new Date();
    // Use createdAt for filtering
    const companyDate = new Date(company.createdAt);

    let filterStart: Date | null = null;
    let filterEnd: Date | null = null;

    const today = new Date(now.setHours(0, 0, 0, 0));

    switch (timeFilter) {
      case 'daily': // Today
        filterStart = today;
        filterEnd = new Date(today);
        filterEnd.setHours(23, 59, 59, 999);
        break;
      case 'weekly': // This week
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());
        startOfWeek.setHours(0, 0, 0, 0);
        filterStart = startOfWeek;

        const endOfWeek = new Date(today);
        endOfWeek.setDate(today.getDate() + (6 - today.getDay()));
        endOfWeek.setHours(23, 59, 59, 999);
        filterEnd = endOfWeek;
        break;
      case 'monthly': // This month
        filterStart = new Date(today.getFullYear(), today.getMonth(), 1);
        filterEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59, 999);
        break;
      case 'yearly': // This year
        filterStart = new Date(today.getFullYear(), 0, 1);
        filterEnd = new Date(today.getFullYear(), 11, 31, 23, 59, 59, 999);
        break;
      case 'custom':
        if (customDateRange) {
          filterStart = customDateRange.start;
          filterStart.setHours(0, 0, 0, 0);
          filterEnd = customDateRange.end;
          filterEnd.setHours(23, 59, 59, 999);
        }
        break;
    }

    if (filterStart && filterEnd) {
      // Show companies that existed by the end of the filter period
      // (Created before or during the selected period)
      matchesTime = companyDate <= filterEnd;
    }

    return matchesSearch && matchesStatus && matchesIndustry && matchesTime;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <CompaniesHeader
        onFilterChange={(filter) => {
          setTimeFilter(filter);
          if (filter !== 'custom') setCustomDateRange(null);
        }}
        onCustomDateChange={(start, end) => {
          setCustomDateRange({ start, end });
          setTimeFilter('custom');
        }}
        onCreateCompany={() => setIsCreateModalOpen(true)}
      />

      {/* Stats - Dynamic */}
      <CompanyStats companies={filteredCompanies} />

      {/* Filters & Controls */}
      <CompanyFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        industryFilter={industryFilter}
        onIndustryChange={setIndustryFilter}
      >
        <div className="flex items-center gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1">
          <button
            onClick={() => setView('grid')}
            className={`rounded-lg px-3 py-2 text-sm font-bold transition-all flex items-center gap-2 ${view === 'grid' ? 'bg-white text-[#1D4F6D] shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden sm:inline">Grid</span>
          </button>
          <button
            onClick={() => setView('table')}
            className={`rounded-lg px-3 py-2 text-sm font-bold transition-all flex items-center gap-2 ${view === 'table' ? 'bg-white text-[#1D4F6D] shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <Table2 className="h-4 w-4" />
            <span className="hidden sm:inline">List</span>
          </button>
        </div>
      </CompanyFilters>

      {/* Content */}
      {view === 'grid' ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCompanies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
          {filteredCompanies.length === 0 && (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-400 font-bold">No companies found matching your criteria</p>
            </div>
          )}
        </div>
      ) : (
        <CompanyTable data={filteredCompanies} />
      )}

      {/* Modals */}
      <CreateCompanyModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateCompany={handleCreateCompany}
      />
    </div>
  );
}