import { useState } from 'react';
import { AlertTriangle, Search, Plus, Download, Filter, TrendingDown, Box } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Tabs } from '@/shared/components/ui/Tabs';
import { Card, CardContent } from '@/shared/components/ui/Card';
import { mockInventoryItems, mockInventoryLogs, mockDamageReports } from '@/services/mock/inventoryMockData';
import { InventoryItem, InventoryLog, DamageReport } from '@/shared/types/entities';

// Sub-components
import { InventoryTable } from '@/features/inventory/components/InventoryTable';
import { DamageLogView } from '@/features/inventory/components/DamageLogView';
import { UsageLogTable } from '@/features/inventory/components/UsageLogTable';
import { AddProductModal } from '@/features/inventory/components/AddProductModal';
import { LogUsageModal, ReportDamageModal } from '@/features/inventory/components/ActionModals';

export function InventoryPage() {
    const [activeTab, setActiveTab] = useState('stock');
    const [searchQuery, setSearchQuery] = useState('');

    // Data State
    const [items, setItems] = useState<InventoryItem[]>(mockInventoryItems);
    const [logs, setLogs] = useState<InventoryLog[]>(mockInventoryLogs);
    const [reports, setReports] = useState<DamageReport[]>(mockDamageReports);

    // Modal State
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isUsageModalOpen, setIsUsageModalOpen] = useState(false);
    const [isDamageModalOpen, setIsDamageModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

    // Handlers
    const handleAddProduct = (newItem: Omit<InventoryItem, 'id' | 'lastUpdated' | 'status'>) => {
        const item: InventoryItem = {
            ...newItem,
            id: `INV-${Math.random().toString(36).substr(2, 9)}`,
            lastUpdated: new Date().toISOString(),
            status: newItem.quantity === 0 ? 'out_of_stock' :
                newItem.quantity <= newItem.reorderThreshold ? 'low_stock' : 'in_stock'
        };
        setItems(prev => [item, ...prev]);
        setIsAddModalOpen(false);
    };

    const handleLogUsage = (usage: { itemId: string; quantity: number; projectId?: string; taskName?: string; notes?: string }) => {
        const item = items.find(i => i.id === usage.itemId);
        if (!item) return;

        // Update Item Stock
        const newQuantity = item.quantity - usage.quantity;
        const updatedItem: InventoryItem = {
            ...item,
            quantity: newQuantity,
            status: newQuantity <= 0 ? 'out_of_stock' :
                newQuantity <= item.reorderThreshold ? 'low_stock' : 'in_stock',
            lastUpdated: new Date().toISOString()
        };

        setItems(prev => prev.map(i => i.id === item.id ? updatedItem : i));

        // Create Log
        const log: InventoryLog = {
            id: `LOG-${Date.now()}`,
            itemId: item.id,
            itemName: item.name,
            quantityMoved: -usage.quantity,
            type: 'usage',
            projectId: usage.projectId,
            projectName: usage.projectId ? 'Current Project' : undefined, // Placeholder
            taskName: usage.taskName,
            handledBy: 'USR1', // Placeholder
            handledByName: 'Current User', // Placeholder
            timestamp: new Date().toISOString(),
            notes: usage.notes
        };

        setLogs(prev => [log, ...prev]);
        setIsUsageModalOpen(false);
    };

    const handleReportDamage = (damage: { itemId: string; quantity: number; notes: string; accountability: string }) => {
        const item = items.find(i => i.id === damage.itemId);
        if (!item) return;

        const report: DamageReport = {
            id: `DAM-${Date.now()}`,
            itemId: item.id,
            itemName: item.name,
            quantity: damage.quantity,
            notes: damage.notes,
            reportedBy: 'USR1',
            reportedByName: 'Current User',
            accountability: damage.accountability,
            timestamp: new Date().toISOString(),
            status: 'pending'
        };

        setReports(prev => [report, ...prev]);
        setIsDamageModalOpen(false);
    };

    const handleResolveDamage = (id: string) => {
        setReports(prev => prev.map(r => r.id === id ? { ...r, status: 'resolved' } : r));
    };

    const handleExport = () => {
        const headers = ['ID', 'Name', 'Category', 'Quantity', 'Unit', 'Threshold', 'Status'];
        const rows = items.map(i => [i.id, i.name, i.category || '', i.quantity, i.unitType, i.reorderThreshold, i.status]);
        const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `inventory_report_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const tabs = [
        { id: 'stock', label: 'Stock List' },
        { id: 'usage', label: 'Usage History' },
        { id: 'damages', label: 'Damages & Defects', count: reports.filter(r => r.status === 'pending').length, alert: true }
    ];

    // Stats
    const totalItemsCount = items.length;
    const lowStockItems = items.filter(i => i.status === 'low_stock' || i.status === 'out_of_stock').length;
    const totalDamages = reports.filter(r => r.status === 'pending').length;

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Inventory Management</h1>
                    <p className="text-gray-500 mt-1 font-medium">Track stock levels, usage, and damages across all projects.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="gap-2 font-bold border-gray-200" onClick={handleExport}>
                        <Download className="h-4 w-4" /> Export Report
                    </Button>
                    <Button
                        className="gap-2 bg-blue-600 hover:bg-blue-700 font-bold shadow-lg shadow-blue-200"
                        onClick={() => setIsAddModalOpen(true)}
                    >
                        <Plus className="h-4 w-4" /> Add Product
                    </Button>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-none shadow-sm bg-gradient-to-br from-blue-600 to-blue-700 text-white">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-blue-100 text-sm font-bold uppercase tracking-wider">Total Products</p>
                                <h3 className="text-3xl font-black mt-1">{totalItemsCount}</h3>
                            </div>
                            <div className="h-12 w-12 rounded-2xl bg-white/20 flex items-center justify-center">
                                <Box className="h-6 w-6 text-white" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-white border border-gray-100">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">Low Stock Alerts</p>
                                <h3 className={`text-3xl font-black mt-1 ${lowStockItems > 0 ? 'text-orange-500' : 'text-green-500'}`}>
                                    {lowStockItems}
                                </h3>
                            </div>
                            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${lowStockItems > 0 ? 'bg-orange-50' : 'bg-green-50'}`}>
                                <AlertTriangle className={`h-6 w-6 ${lowStockItems > 0 ? 'text-orange-600' : 'text-green-600'}`} />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-white border border-gray-100">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">Unresolved Damages</p>
                                <h3 className="text-3xl font-black mt-1 text-red-600">{totalDamages}</h3>
                            </div>
                            <div className="h-12 w-12 rounded-2xl bg-red-50 flex items-center justify-center">
                                <TrendingDown className="h-6 w-6 text-red-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Main Content Area */}
            <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100 bg-gray-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

                    <div className="flex items-center gap-3">
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search inventory"
                                className="pl-10 bg-white border-gray-200 focus:border-blue-400 transition-all rounded-xl"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Button variant="outline" size="icon" className="rounded-xl border-gray-200">
                            <Filter className="h-4 w-4 text-gray-500" />
                        </Button>
                    </div>
                </div>

                <div className="p-0">
                    {activeTab === 'stock' && (
                        <InventoryTable
                            items={items}
                            searchQuery={searchQuery}
                            onLogUsage={(item) => { setSelectedItem(item); setIsUsageModalOpen(true); }}
                            onReportDamage={(item) => { setSelectedItem(item); setIsDamageModalOpen(true); }}
                        />
                    )}
                    {activeTab === 'usage' && (
                        <UsageLogTable logs={logs} searchQuery={searchQuery} />
                    )}
                    {activeTab === 'damages' && (
                        <DamageLogView
                            reports={reports.filter(r =>
                                r.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                (r.projectName && r.projectName.toLowerCase().includes(searchQuery.toLowerCase())) ||
                                r.reportedByName.toLowerCase().includes(searchQuery.toLowerCase())
                            )}
                            onResolve={handleResolveDamage}
                        />
                    )}
                </div>
            </div>

            {/* Modals */}
            <AddProductModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={handleAddProduct}
            />
            {selectedItem && (
                <>
                    <LogUsageModal
                        isOpen={isUsageModalOpen}
                        onClose={() => setIsUsageModalOpen(false)}
                        item={selectedItem}
                        onLog={handleLogUsage}
                    />
                    <ReportDamageModal
                        isOpen={isDamageModalOpen}
                        onClose={() => setIsDamageModalOpen(false)}
                        item={selectedItem}
                        onReport={handleReportDamage}
                    />
                </>
            )}
        </div>
    );
}
