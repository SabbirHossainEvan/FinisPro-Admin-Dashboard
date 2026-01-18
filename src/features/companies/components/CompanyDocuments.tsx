import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { FileText, Download, Eye, Trash2, Calendar, Search, Filter, ShieldCheck } from 'lucide-react';
import { Input } from '@/shared/components/ui/Input';

const companyDocuments = [
    {
        id: 1,
        name: 'Company Registration Certificate.pdf',
        type: 'PDF',
        size: '1.2 MB',
        date: '2024-01-15',
        category: 'Legal',
        author: 'Admin',
    },
    {
        id: 2,
        name: 'Insurance Policy 2024.pdf',
        type: 'PDF',
        size: '3.5 MB',
        date: '2024-02-10',
        category: 'Insurance',
        author: 'Admin',
    },
    {
        id: 3,
        name: 'Tax Compliance Report Q3.pdf',
        type: 'PDF',
        size: '0.8 MB',
        date: '2024-09-30',
        category: 'Finance',
        author: 'Sarah Johnson',
    },
    {
        id: 4,
        name: 'Supplier Agreement v2.docx',
        type: 'Word',
        size: '450 KB',
        date: '2024-05-20',
        category: 'Contracts',
        author: 'John Doe',
    },
    {
        id: 5,
        name: 'OSHA Safety Certification.pdf',
        type: 'PDF',
        size: '2.1 MB',
        date: '2024-06-12',
        category: 'Safety',
        author: 'Admin',
    },
];

export function CompanyDocuments() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search company documents..." className="pl-10 h-10 border-gray-200" />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <Button variant="outline" className="gap-2 h-10 border-gray-200 text-gray-600 hover:text-gray-900">
                        <Filter className="h-4 w-4" />
                        Filter
                    </Button>
                    <Button className="gap-2 h-10 bg-[#1D4F6D] hover:bg-[#163a50] text-white shadow-md flex-1 md:flex-none">
                        <FileText className="h-4 w-4" />
                        Upload Document
                    </Button>
                </div>
            </div>

            <Card className="overflow-hidden border-gray-100 shadow-sm rounded-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Document Name</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider hidden md:table-cell">Category</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Author</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Upload Date</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {companyDocuments.map((doc) => (
                                <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-gray-50 group-hover:bg-blue-50 transition-colors">
                                                <FileText className="h-5 w-5 text-gray-400 group-hover:text-[#1D4F6D]" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-900 leading-tight">{doc.name}</p>
                                                <p className="text-xs text-gray-500 mt-1">{doc.size} • {doc.type}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 hidden md:table-cell">
                                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#1D4F6D]">
                                            {doc.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 hidden sm:table-cell">
                                        <div className="flex items-center gap-2">
                                            <div className="h-6 w-6 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center">
                                                <ShieldCheck className="h-3 w-3 text-gray-400" />
                                            </div>
                                            <span className="text-sm text-gray-600 font-medium">{doc.author}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1.5 text-sm text-gray-500">
                                            <Calendar className="h-4 w-4" />
                                            {doc.date}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-[#1D4F6D] hover:bg-blue-50">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-green-600 hover:bg-green-50">
                                                <Download className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-red-600 hover:bg-red-50">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
