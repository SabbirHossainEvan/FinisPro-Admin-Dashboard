import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, BookOpen, DollarSign } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Card } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { Modal } from '@/shared/components/ui/Modal';
import { Label } from '@/shared/components/ui/Label';
import { SEO } from '@/shared/components/seo/SEO';

import { MOCK_LIBRARY } from '@/services/mock/mockData';

export interface StandardTask {
    id: string;
    name: string;
    category: string;
    description: string;
    internalCost: number;
}

export function TaskLibraryPage() {
    const [tasks, setTasks] = useState<StandardTask[]>(MOCK_LIBRARY);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<StandardTask | null>(null);

    // Form State
    const [formData, setFormData] = useState<Partial<StandardTask>>({
        name: '',
        category: '',
        description: '',
        internalCost: 0
    });

    const filteredTasks = tasks.filter(task =>
        task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleOpenModal = (task?: StandardTask) => {
        if (task) {
            setEditingTask(task);
            setFormData(task);
        } else {
            setEditingTask(null);
            setFormData({ name: '', category: '', description: '', internalCost: 0 });
        }
        setIsModalOpen(true);
    };

    const handleSave = () => {
        if (editingTask) {
            setTasks(tasks.map(t => t.id === editingTask.id ? { ...t, ...formData } as StandardTask : t));
        } else {
            setTasks([...tasks, { ...formData, id: Date.now().toString() } as StandardTask]);
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id: string) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="space-y-8 pb-12">
            <SEO title="Task Library" description="Manage standard task definitions and pricing." />

            {/* Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-50 rounded-2xl">
                        <BookOpen className="h-8 w-8 text-indigo-600" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Task Library</h1>
                        <p className="text-sm font-medium text-gray-500">Standardize tasks and internal costs across all projects.</p>
                    </div>
                </div>
                <Button onClick={() => handleOpenModal()} className="w-full sm:w-auto gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-12 px-6 rounded-xl shadow-lg shadow-indigo-200">
                    <Plus className="h-5 w-5" />
                    Add New Task
                </Button>
            </div>

            {/* Search & Grid */}
            <div className="space-y-6">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                        placeholder="Search library..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-12 h-12 text-base border-gray-200 focus:border-indigo-500 rounded-xl"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTasks.map(task => (
                        <Card key={task.id} className="group hover:border-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between items-start">
                                    <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                                        {task.category}
                                    </Badge>
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                                        <Button size="sm" variant="ghost" onClick={() => handleOpenModal(task)} className="h-8 w-8 p-0">
                                            <Edit2 className="h-4 w-4 text-gray-500" />
                                        </Button>
                                        <Button size="sm" variant="ghost" onClick={() => handleDelete(task.id)} className="h-8 w-8 p-0 hover:text-red-600">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2">{task.name}</h3>
                                    <p className="text-sm text-gray-500 line-clamp-2">{task.description}</p>
                                </div>

                                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Internal Cost</span>
                                    <div className="flex items-center gap-1 text-indigo-900 font-black text-lg">
                                        <DollarSign className="h-4 w-4 text-indigo-500" />
                                        {task.internalCost.toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Edit/Create Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingTask ? "Edit Task" : "Create New Task"}
                maxWidth="md"
            >
                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label>Task Name</Label>
                        <Input
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Install Drywall"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Category</Label>
                            <Input
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                placeholder="e.g. Carpentry"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Internal Cost ($)</Label>
                            <Input
                                type="number"
                                value={formData.internalCost}
                                onChange={(e) => setFormData({ ...formData, internalCost: parseFloat(e.target.value) })}
                                placeholder="0.00"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Description</Label>
                        <Input
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Task details..."
                        />
                    </div>
                    <div className="flex justify-end gap-2 pt-4">
                        <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white">Save Task</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
