import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { FileText, Download, Eye, Trash2, Calendar, Search, Filter } from 'lucide-react';
import { Input } from '@/shared/components/ui/Input';

const documents = [
    {
        id: 1,
        name: 'Site Safety Audit Q4.pdf',
        type: 'PDF',
        size: '2.4 MB',
        date: '2024-10-15',
        category: 'Safety',
        author: 'John Doe',
    },
    {
        id: 2,
        name: 'Revised Budget Estimates.xlsx',
        type: 'Excel',
        size: '1.1 MB',
        date: '2024-10-12',
        category: 'Finance',
        author: 'Sarah Connor',
    },
    {
        id: 3,
        name: 'Technical Schematics Sector 4.dwg',
        type: 'CAD',
        size: '15.8 MB',
        date: '2024-10-10',
        category: 'Engineering',
        author: 'Mike Ross',
    },
    {
        id: 4,
        name: 'Worker Attendance Records.csv',
        type: 'CSV',
        size: '450 KB',
        date: '2024-10-20',
        category: 'HR',
        author: 'Rachel Zane',
    },
];

export function ProjectDocuments() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search documents..." className="pl-10 h-10" />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <Button variant="outline" className="gap-2 h-10 border-gray-200">
                        <Filter className="h-4 w-4" />
                        Filter
                    </Button>
                    <Button className="gap-2 h-10 bg-blue-600 hover:bg-blue-700 shadow-md flex-1 md:flex-none">
                        <FileText className="h-4 w-4" />
                        Upload File
                    </Button>
                </div>
            </div>

            <Card className="overflow-hidden border-gray-100 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Document Name</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider hidden md:table-cell">Category</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Author</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {documents.map((doc) => (
                                <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-gray-50 group-hover:bg-blue-50 transition-colors">
                                                <FileText className="h-5 w-5 text-gray-400 group-hover:text-blue-500" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-900 leading-tight">{doc.name}</p>
                                                <p className="text-xs text-gray-500 mt-1">{doc.size} • {doc.type}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 hidden md:table-cell">
                                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                                            {doc.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 hidden sm:table-cell">
                                        <div className="flex items-center gap-2">
                                            <div className="h-6 w-6 rounded-full bg-gray-100 border border-gray-200" />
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
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-blue-600">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-green-600">
                                                <Download className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-red-600">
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
