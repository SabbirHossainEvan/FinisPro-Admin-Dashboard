import { useState } from 'react';
import { Plus, Trash2, Edit, CheckSquare, DollarSign } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Badge } from '@/shared/components/ui/Badge';

interface TaskDef {
    id: string;
    name: string;
    description: string;
    category: string;
    internalValue: number;
    assignedRooms: string[]; // ['all', 'floor-1-101', etc.]
}

export function ProjectTasks() {
    const [tasks, setTasks] = useState<TaskDef[]>([
        { id: 't1', name: 'Electrical Rough-in', description: 'Main wiring and boxes', category: 'Electrical', internalValue: 1200, assignedRooms: ['all'] },
        { id: 't2', name: 'Premium Trim', description: 'Floor baseboards and window casing', category: 'Carpentry', internalValue: 800, assignedRooms: ['floor-1-101', 'floor-1-102'] }
    ]);

    const [isAdding, setIsAdding] = useState(false);
    const [newTask, setNewTask] = useState<Partial<TaskDef>>({
        name: '',
        category: 'General',
        internalValue: 0,
        assignedRooms: ['all']
    });

    const addTask = () => {
        if (!newTask.name) return;
        setTasks([...tasks, {
            ...newTask,
            id: Date.now().toString(),
            description: newTask.description || '',
            category: newTask.category || 'General',
            internalValue: newTask.internalValue || 0,
            assignedRooms: newTask.assignedRooms || ['all']
        } as TaskDef]);
        setIsAdding(false);
        setNewTask({ name: '', category: 'General', internalValue: 0, assignedRooms: ['all'] });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">Task Management</h2>
                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-tight font-bold">Manage predefined tasks & internal values</p>
                </div>
                <Button onClick={() => setIsAdding(true)} className="gap-2 h-10 px-6">
                    <Plus className="h-4 w-4" />
                    Define New Task
                </Button>
            </div>

            {isAdding && (
                <Card className="p-6 border-blue-100 shadow-xl shadow-blue-900/5 animate-in zoom-in-95">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Task Name</label>
                            <Input
                                value={newTask.name}
                                onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
                                placeholder="e.g. Drywall Installation"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Category</label>
                            <Input
                                value={newTask.category}
                                onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                                placeholder="e.g. Interior"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase">Internal Value ($)</label>
                            <div className="relative">
                                <Input
                                    type="number"
                                    value={newTask.internalValue}
                                    onChange={(e) => setNewTask({ ...newTask, internalValue: Number(e.target.value) })}
                                    className="pl-8"
                                />
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-3 pt-6 border-t border-gray-100">
                        <Button variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
                        <Button onClick={addTask}>Add to Library</Button>
                    </div>
                </Card>
            )}

            <div className="grid grid-cols-1 gap-4">
                {tasks.map(task => (
                    <Card key={task.id} className="group hover:border-blue-200 transition-all overflow-hidden border-gray-100 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center p-5 gap-6">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50 text-gray-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                <CheckSquare className="h-6 w-6" />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center gap-3">
                                    <h3 className="font-extrabold text-gray-900">{task.name}</h3>
                                    <Badge variant="outline" className="text-[10px] uppercase font-bold">{task.category}</Badge>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">{task.description || "No description provided."}</p>
                            </div>

                            <div className="flex flex-wrap items-center gap-8">
                                <div className="text-right">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Internal Value</p>
                                    <p className="text-lg font-black text-[#1D4F6D]">${task.internalValue.toLocaleString()}</p>
                                </div>

                                <div className="text-right">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Assigned Rooms</p>
                                    <div className="flex justify-end gap-1">
                                        {task.assignedRooms.includes('all') ? (
                                            <Badge className="bg-green-50 text-green-700 border-green-100">ALL ROOMS</Badge>
                                        ) : (
                                            <Badge variant="outline" className="font-bold">{task.assignedRooms.length} ROOMS</Badge>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button size="sm" variant="ghost" className="h-10 w-10 p-0 rounded-xl hover:bg-gray-50">
                                        <Edit className="h-4 w-4 text-gray-400" />
                                    </Button>
                                    <Button size="sm" variant="ghost" className="h-10 w-10 p-0 rounded-xl hover:bg-red-50 hover:text-red-600">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
