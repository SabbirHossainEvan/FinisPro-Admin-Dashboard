import { useState, useCallback } from 'react';
import { Plus, Trash2, Home, Box, Layers, X, Edit2, User, Image as ImageIcon, ChevronRight, DollarSign, Calendar, AlertCircle, Hammer, CheckSquare } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Badge } from '@/shared/components/ui/Badge';
import { Modal } from '@/shared/components/ui/Modal';
import { MOCK_PROJECT_SCOPE, mockWorkers } from '@/services/mock/mockData';

import { Floor, Task } from '@/shared/types';


// --- Sub-components to ISOLATE Focus Management ---
const RenameInput = ({ initialValue, onSave, onCancel }: { initialValue: string, onSave: (val: string) => void, onCancel: () => void }) => {
    const [value, setValue] = useState(initialValue);
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') onSave(value);
        if (e.key === 'Escape') onCancel();
    };
    return (
        <div className="flex items-center gap-2">
            <Input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="h-9 w-64 text-xl font-bold border-blue-400 ring-2 ring-blue-100"
                autoFocus
                onBlur={() => onSave(value)} // Auto-save on blur for better UX
            />
        </div>
    );
};

// Isolated Form for New Floor
const AddFloorForm = ({ onSave, onCancel }: { onSave: (name: string) => void, onCancel: () => void }) => {
    const [name, setName] = useState('');
    return (
        <div className="space-y-4">
            <div>
                <label className="text-sm font-bold text-gray-700">Floor / Section Name</label>
                <Input
                    placeholder="e.g., Floor 3"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1"
                    autoFocus
                />
            </div>
            <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={onCancel}>Cancel</Button>
                <Button onClick={() => onSave(name)} disabled={!name.trim()}>Create</Button>
            </div>
        </div>
    );
};

// Isolated Form for New Room
const AddRoomForm = ({ onSave, onCancel }: { onSave: (name: string) => void, onCancel: () => void }) => {
    const [name, setName] = useState('');
    return (
        <div className="space-y-4">
            <div>
                <label className="text-sm font-bold text-gray-700">Room Name</label>
                <Input
                    placeholder="e.g., Master Bedroom"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1"
                    autoFocus
                />
            </div>
            <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={onCancel}>Cancel</Button>
                <Button onClick={() => onSave(name)} disabled={!name.trim()}>Create Room</Button>
            </div>
        </div>
    );
};


// ... (imports)

// --- Constants for House Standard ---
const FIXED_HOUSE_SECTIONS = ['Basement', 'Main floor', 'Upstairs', 'Exterior', 'Full house'];

interface ProjectStructureProps {
    projectType?: 'apartment_building' | 'house';
    initialFloors?: Floor[];
}

export function ProjectStructure({ projectType = 'apartment_building', initialFloors }: ProjectStructureProps) {
    // Determine labels based on type
    const isHouse = projectType === 'house';
    const sectionLabel = isHouse ? "Section" : "Floor";
    const addSectionLabel = isHouse ? "Add Section" : "Add Floor";

    // Structure State
    const [floors, setFloors] = useState<Floor[]>(() => {
        if (initialFloors && initialFloors.length > 0) {
            if (isHouse) {
                const hasFullHouse = initialFloors.some(f => f.name.toLowerCase() === 'full house');
                if (!hasFullHouse) {
                    return [
                        { id: 'full-house', projectId: 'p1', number: 0, name: 'Full house', tasks: [], rooms: [] },
                        ...initialFloors
                    ];
                }
            }
            return initialFloors;
        }

        const defaultFloors: Floor[] = [
            {
                id: "f1",
                projectId: "p1",
                number: 1,
                name: isHouse ? "Main floor" : "Floor 1",
                tasks: [
                    { id: "t1", name: "Structural Framing", category: "Framing", description: "...", status: "completed" as const, assignedTo: ['w1'], internalValue: 500, startDate: '2024-01-10', dueDate: '2024-01-15', priority: 'high' as const, isCustom: false, approved: true, photos: [] },
                    { id: "t2", name: "Rough-in Plumbing", category: "Plumbing", description: "...", status: "active" as const, assignedTo: ['w2'], internalValue: 350, startDate: '2024-01-16', dueDate: '2024-01-20', priority: 'medium' as const, isCustom: false, approved: true, photos: [] }
                ],
                rooms: [
                    {
                        id: "r1",
                        floorId: "f1",
                        number: "1",
                        name: "Living Room",
                        type: "Living Area",
                        status: "pending" as const,
                        assignedWorkers: ['w1'],
                        tasks: [
                            { id: "t3", name: "Install Drywall", category: "Drywall", description: "...", status: "pending" as const, assignedTo: ['w1'], internalValue: 200, startDate: '2024-01-22', dueDate: '2024-01-25', priority: 'low' as const, isCustom: false, approved: false, photos: [] }
                        ]
                    },
                    { id: "r2", floorId: "f1", number: "2", name: "Kitchen", type: "Kitchen", status: "pending" as const, assignedWorkers: [], tasks: [] }
                ]
            }
        ];

        if (isHouse) {
            return [
                { id: 'full-house', projectId: 'p1', number: 0, name: 'Full house', tasks: [], rooms: [] },
                ...defaultFloors
            ];
        }
        return defaultFloors;
    });

    // UI State
    const [isAddFloorModalOpen, setIsAddFloorModalOpen] = useState(false);
    const [isAddRoomModalOpen, setIsAddRoomModalOpen] = useState(false);
    const [isAssignTaskModalOpen, setIsAssignTaskModalOpen] = useState(false);

    const closeAddFloorModal = useCallback(() => setIsAddFloorModalOpen(false), []);
    const closeAddRoomModal = useCallback(() => setIsAddRoomModalOpen(false), []);
    const closeAssignTaskModal = useCallback(() => setIsAssignTaskModalOpen(false), []);

    // Edit/Rename State
    const [editingId, setEditingId] = useState<string | null>(null);

    // Assignment State
    const [selectedFloorId, setSelectedFloorId] = useState<string | null>(null);
    const [targetAssignment, setTargetAssignment] = useState<{ type: 'floor' | 'room', id: string, name: string } | null>(null);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    // Extended Assignment Fields
    const [selectedTaskDef, setSelectedTaskDef] = useState<any>(null); // Step 1
    const [customTaskName, setCustomTaskName] = useState(''); // New Step 1b: Custom Name

    // Step 2 & 3 Fields
    const [selectedWorkerId, setSelectedWorkerId] = useState<string>('');
    const [taskDescription, setTaskDescription] = useState('');
    const [taskImages, setTaskImages] = useState<string[]>([]);
    const [taskValue, setTaskValue] = useState<string>('');
    const [taskPriority, setTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
    const [taskDates, setTaskDates] = useState({ start: '', end: '' });


    // --- Rename Logic ---
    const saveRename = (newName: string, type: 'floor' | 'room', parentFloorId?: string) => {
        if (!editingId) return;
        if (!newName.trim()) { setEditingId(null); return; }

        if (type === 'floor') {
            setFloors(floors.map(f => f.id === editingId ? { ...f, name: newName } : f));
        } else if (type === 'room' && parentFloorId) {
            setFloors(floors.map(f => {
                if (f.id === parentFloorId) {
                    return { ...f, rooms: f.rooms.map(r => r.id === editingId ? { ...r, name: newName } : r) };
                }
                return f;
            }));
        }
        setEditingId(null);
    };

    // --- Creation Logic ---
    const handleCreateFloor = (name: string) => {
        setFloors([...floors, { id: Date.now().toString(), projectId: 'p1', number: floors.length + 1, name, tasks: [], rooms: [] }]);
        setIsAddFloorModalOpen(false);
    };

    const handleCreateRoom = (name: string) => {
        if (selectedFloorId) {
            setFloors(floors.map(f => f.id === selectedFloorId ? { ...f, rooms: [...f.rooms, { id: Date.now().toString(), floorId: f.id, number: (f.rooms.length + 1).toString(), name, type: 'General', status: 'pending', assignedWorkers: [], tasks: [] }] } : f));
            setIsAddRoomModalOpen(false);
        }
    };

    // --- Assignment & Editing Logic ---
    const openAssignModal = (type: 'floor' | 'room', id: string, name: string, taskToEdit: Task | null = null) => {
        setTargetAssignment({ type, id, name });
        setEditingTask(taskToEdit);

        if (taskToEdit) {
            // Populate for edit
            setSelectedTaskDef({ name: taskToEdit.name, id: 'custom' });
            setCustomTaskName(taskToEdit.name);
            setSelectedWorkerId(taskToEdit.assignedTo?.[0] || '');
            setTaskDescription(taskToEdit.description || '');
            setTaskImages(taskToEdit.photos?.map(p => p.url) || []);
            setTaskValue(taskToEdit.internalValue ? taskToEdit.internalValue.toString() : '');
            setTaskPriority(taskToEdit.priority || 'medium');
            setTaskDates({ start: taskToEdit.startDate || '', end: taskToEdit.dueDate || '' });
        } else {
            // Reset for new
            setSelectedTaskDef(null);
            setCustomTaskName('');
            setSelectedWorkerId('');
            setTaskDescription('');
            setTaskImages([]);
            setTaskValue('');
            setTaskPriority('medium');
            setTaskDates({ start: '', end: '' });
        }
        setIsAssignTaskModalOpen(true);
    };

    const handleFinalizeAssignment = () => {
        if (!targetAssignment) return;
        if (!editingTask && !selectedTaskDef) return;

        // Use custom name if it's a custom task, otherwise use def name
        const finalName = (selectedTaskDef?.id === 'custom' && customTaskName) ? customTaskName : (selectedTaskDef?.name || editingTask?.name || 'Task');

        const newTask: Task = {
            id: editingTask ? editingTask.id : Date.now().toString(),
            name: finalName,
            status: editingTask ? editingTask.status : 'pending',
            assignedTo: selectedWorkerId ? [selectedWorkerId] : [],
            description: taskDescription,
            category: selectedTaskDef?.category || 'General',
            isCustom: selectedTaskDef?.id === 'custom',
            approved: false,
            photos: taskImages.map(url => ({ id: Math.random().toString(), url, type: 'before', uploadedBy: 'admin', uploadedAt: new Date().toISOString(), approved: false })),
            internalValue: taskValue ? parseFloat(taskValue) : undefined,
            priority: taskPriority,
            startDate: taskDates.start,
            dueDate: taskDates.end
        };

        const updateTasks = (tasks: Task[] = []) => editingTask ? tasks.map(t => t.id === editingTask.id ? newTask : t) : [...tasks, newTask];

        const updatedFloors = floors.map(floor => {
            if (targetAssignment.type === 'floor' && floor.id === targetAssignment.id) {
                return { ...floor, tasks: updateTasks(floor.tasks) };
            }
            if (targetAssignment.type === 'room') {
                // Check if room belongs to this floor
                const roomIndex = floor.rooms.findIndex(r => r.id === targetAssignment.id);
                if (roomIndex !== -1) {
                    const updatedRooms = [...floor.rooms];
                    updatedRooms[roomIndex] = { ...updatedRooms[roomIndex], tasks: updateTasks(updatedRooms[roomIndex].tasks) };
                    return { ...floor, rooms: updatedRooms };
                }
            }
            return floor;
        });

        setFloors(updatedFloors);
        setIsAssignTaskModalOpen(false);
        setTargetAssignment(null);
        setEditingTask(null);
    };

    const getAssignedWorkerName = (workerId: string) => {
        const worker = mockWorkers.find(w => w.id === workerId);
        return worker ? worker.name : 'Unassigned';
    }
    const getAssignedWorkerAvatar = (workerId: string) => {
        const worker = mockWorkers.find(w => w.id === workerId);
        return worker?.avatar;
    }


    return (
        <div className="flex gap-6 relative min-h-[600px] animate-in fade-in duration-500">
            {/* Main Structure View */}
            <div className={`flex-1 transition-all duration-300 space-y-8`}>

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-extrabold text-gray-900">Project Structure</h2>
                        <p className="text-gray-500">Manage structure, {isHouse ? 'sections' : 'floors'}, and assignments.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button onClick={() => setIsAddFloorModalOpen(true)} className="bg-gray-900 text-white hover:bg-gray-800 shadow-xl shadow-gray-200 h-11 px-6 text-sm font-bold">
                            <Plus className="h-4 w-4 mr-2" />
                            {addSectionLabel}
                        </Button>
                    </div>
                </div>

                {/* Floors List */}
                <div className="space-y-8">
                    {floors.map((floor) => (
                        <div key={floor.id} className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-lg">
                            {/* Floor Header */}
                            <div className="bg-gray-50/50 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100">
                                <div className="flex items-center gap-5">
                                    <div className="h-12 w-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-gray-100 ring-4 ring-gray-50">
                                        {floor.name.toLowerCase() === 'full house' ? (
                                            <Box className="h-6 w-6 text-indigo-600" />
                                        ) : isHouse ? (
                                            <Home className="h-6 w-6 text-purple-600" />
                                        ) : (
                                            <Layers className="h-6 w-6 text-blue-600" />
                                        )}
                                    </div>

                                    {editingId === floor.id ? (
                                        <RenameInput
                                            initialValue={floor.name}
                                            onSave={(val) => saveRename(val, 'floor')}
                                            onCancel={() => setEditingId(null)}
                                        />
                                    ) : (
                                        <div
                                            className={`group flex items-center gap-3 ${isHouse && FIXED_HOUSE_SECTIONS.some(s => s.toLowerCase() === floor.name.toLowerCase()) ? 'cursor-default' : 'cursor-pointer'}`}
                                            onClick={() => {
                                                const isFixed = isHouse && FIXED_HOUSE_SECTIONS.some(s => s.toLowerCase() === floor.name.toLowerCase());
                                                if (!isFixed) setEditingId(floor.id);
                                            }}
                                        >
                                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">{floor.name}</h3>
                                            {!(isHouse && FIXED_HOUSE_SECTIONS.some(s => s.toLowerCase() === floor.name.toLowerCase())) && (
                                                <Edit2 className="h-4 w-4 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:text-blue-500 transition-all" />
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center gap-3">
                                    <Button
                                        className="bg-white border-2 border-dashed border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-700 hover:bg-blue-50 h-10 font-bold shadow-sm transition-all"
                                        onClick={() => openAssignModal('floor', floor.id, floor.name)}
                                    >
                                        <Layers className="h-4 w-4 mr-2" /> Assign {floor.name.toLowerCase() === 'full house' ? 'Project task' : `${sectionLabel} Task`}
                                    </Button>
                                    {floor.name.toLowerCase() !== 'full house' && (
                                        <Button
                                            className="bg-blue-600 text-white hover:bg-blue-700 h-10 font-bold shadow-lg shadow-blue-100"
                                            onClick={() => { setSelectedFloorId(floor.id); setIsAddRoomModalOpen(true); }}
                                        >
                                            <Plus className="h-4 w-4 mr-2" /> Add Room
                                        </Button>
                                    )}
                                    {!(isHouse && FIXED_HOUSE_SECTIONS.some(s => s.toLowerCase() === floor.name.toLowerCase())) && (
                                        <Button
                                            size="icon"
                                            variant="ghost"
                                            className="h-10 w-10 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl"
                                            onClick={() => setFloors(floors.filter(f => f.id !== floor.id))}
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </Button>
                                    )}
                                </div>
                            </div>

                            <div className="p-8 space-y-10">
                                {/* Floor Level Tasks */}
                                {(floor.tasks?.length ?? 0) > 0 && (
                                    <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100">
                                        <h4 className="text-sm font-bold text-blue-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                            <Hammer className="h-4 w-4" /> {sectionLabel} Level Works
                                        </h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {floor.tasks?.map(task => (
                                                <div key={task.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all group relative cursor-pointer" onClick={() => openAssignModal('floor', floor.id, floor.name, task)}>
                                                    <div className="flex items-start justify-between mb-3">
                                                        <div className={`h-8 px-2 rounded-lg flex items-center justify-center text-[10px] font-bold uppercase tracking-wider ${task.priority === 'high' ? 'bg-red-50 text-red-600' : task.priority === 'medium' ? 'bg-orange-50 text-orange-600' : 'bg-gray-100 text-gray-600'}`}>
                                                            {task.priority || 'Normal'}
                                                        </div>
                                                        <Badge className={`${task.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'} border-0 font-bold`}>
                                                            {task.status}
                                                        </Badge>
                                                    </div>
                                                    <h5 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2">{task.name}</h5>

                                                    {/* Meta Info */}
                                                    <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
                                                        <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                                                            <Calendar className="h-3.5 w-3.5" />
                                                            {task.startDate ? `${task.startDate} - ${task.dueDate}` : 'No dates set'}
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            {task.assignedTo && task.assignedTo.length > 0 ? (
                                                                <div className="flex items-center gap-2 bg-gray-50 pl-1 pr-3 py-1 rounded-full border border-gray-100">
                                                                    <img src={getAssignedWorkerAvatar(task.assignedTo[0])} className="h-5 w-5 rounded-full object-cover" />
                                                                    <span className="text-xs font-bold text-gray-700">{getAssignedWorkerName(task.assignedTo[0])}</span>
                                                                </div>
                                                            ) : (
                                                                <div className="flex items-center gap-2 text-gray-400 text-xs italic">
                                                                    <User className="h-3.5 w-3.5" /> Unassigned
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Hover Actions */}
                                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-full hover:bg-gray-100"><Edit2 className="h-4 w-4 text-gray-500" /></Button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {floor.name.toLowerCase() !== 'full house' && (
                                    <div>
                                        <div className="flex items-center justify-between mb-6">
                                            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                                <Home className="h-4 w-4" /> Rooms & Areas ({floor.rooms.length})
                                            </h4>
                                        </div>

                                        {floor.rooms.length > 0 ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                                {floor.rooms.map((room) => (
                                                    <div key={room.id} className="relative bg-white border border-gray-200 rounded-2xl hover:border-blue-400 hover:shadow-xl transition-all duration-300 flex flex-col">

                                                        {/* Room Header */}
                                                        <div className="p-5 border-b border-gray-100 bg-gray-50/30 rounded-t-2xl flex items-start justify-between">
                                                            <div className="flex items-start gap-4">
                                                                <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm mt-1">
                                                                    <Box className="h-5 w-5 text-gray-500" />
                                                                </div>
                                                                <div>
                                                                    {editingId === room.id ? (
                                                                        <RenameInput
                                                                            initialValue={room.name}
                                                                            onSave={(val) => saveRename(val, 'room', floor.id)}
                                                                            onCancel={() => setEditingId(null)}
                                                                        />
                                                                    ) : (
                                                                        <div className="group/name flex items-center gap-2 cursor-pointer" onClick={() => setEditingId(room.id)}>
                                                                            <h5 className="font-extrabold text-xl text-gray-800">{room.name}</h5>
                                                                            <Edit2 className="h-3.5 w-3.5 text-gray-300 opacity-0 group-hover/name:opacity-100 transition-opacity" />
                                                                        </div>
                                                                    )}
                                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-100 px-2 py-0.5 rounded-md mt-1 inline-block">{room.type}</span>
                                                                </div>
                                                            </div>
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                className="text-gray-300 hover:text-red-500"
                                                                onClick={() => {
                                                                    setFloors(floors.map(f => f.id === floor.id ? { ...f, rooms: f.rooms.filter(r => r.id !== room.id) } : f));
                                                                }}
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </div>

                                                        {/* Room Tasks */}
                                                        <div className="p-5 flex-1 space-y-3">
                                                            {room.tasks.map(task => (
                                                                <div key={task.id} className="group/task bg-white border border-gray-100 rounded-xl p-3 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer" onClick={() => openAssignModal('room', room.id, room.name, task)}>
                                                                    <div className="flex justify-between items-start">
                                                                        <span className="text-sm font-bold text-gray-800 line-clamp-1">{task.name}</span>
                                                                        <div className={`w-2 h-2 rounded-full ${task.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'}`} />
                                                                    </div>
                                                                    <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                                                                        <span>{task.dueDate || 'No due date'}</span>
                                                                        {task.assignedTo?.[0] ? (
                                                                            <img src={getAssignedWorkerAvatar(task.assignedTo[0])} className="h-5 w-5 rounded-full border border-white shadow-sm" title={getAssignedWorkerName(task.assignedTo[0])} />
                                                                        ) : (
                                                                            <User className="h-3.5 w-3.5 text-gray-300" />
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            ))}

                                                            <Button
                                                                variant="ghost"
                                                                className="w-full border border-dashed border-gray-200 text-gray-400 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 h-10 rounded-xl"
                                                                onClick={() => openAssignModal('room', room.id, room.name)}
                                                            >
                                                                <Plus className="h-4 w-4 mr-2" /> Add Task
                                                            </Button>
                                                        </div>
                                                    </div>
                                                ))}

                                                {/* Add Room Card Button */}
                                                <button
                                                    onClick={() => { setSelectedFloorId(floor.id); setIsAddRoomModalOpen(true); }}
                                                    className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center gap-3 min-h-[250px] text-gray-400 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all group"
                                                >
                                                    <div className="h-14 w-14 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 group-hover:scale-110 transition-transform shadow-inner">
                                                        <Plus className="h-6 w-6" />
                                                    </div>
                                                    <span className="text-lg font-bold">Add Another Room</span>
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-gray-100 rounded-2xl bg-gray-50/30">
                                                <p className="font-bold text-gray-400">No rooms assigned to {floor.name}</p>
                                                <Button
                                                    onClick={() => { setSelectedFloorId(floor.id); setIsAddRoomModalOpen(true); }}
                                                    className="mt-4 bg-white border-2 border-dashed border-gray-200 text-gray-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 h-11 px-8 font-bold shadow-sm transition-all rounded-xl"
                                                >
                                                    <Plus className="h-4 w-4 mr-2" /> Create First Room
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>


            {/* Modals with ISOLATED Forms */}
            <Modal isOpen={isAddFloorModalOpen} onClose={closeAddFloorModal} title={`Add New ${sectionLabel}`} maxWidth="sm">
                <AddFloorForm onSave={handleCreateFloor} onCancel={closeAddFloorModal} />
            </Modal>
            <Modal isOpen={isAddRoomModalOpen} onClose={closeAddRoomModal} title="Add Room" maxWidth="sm">
                <AddRoomForm onSave={handleCreateRoom} onCancel={closeAddRoomModal} />
            </Modal>


            {/* --- FULL ASSIGNMENT MODAL (Wizard-like) --- */}
            <Modal isOpen={isAssignTaskModalOpen} onClose={closeAssignTaskModal} title={editingTask ? `Edit Task: ${editingTask.name}` : `Assign Task to: ${targetAssignment?.name}`} maxWidth="2xl">
                <div className="min-h-[400px] flex flex-col">

                    {/* Step 1: Select Task Definition (Skip if Editing) */}
                    {!selectedTaskDef && !editingTask && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-bold text-gray-900">1. Select Task to Assign</h4>
                                <Button size="sm" variant="outline" onClick={() => setSelectedTaskDef({ id: 'custom', name: 'Custom Task' })}>
                                    or Create New Custom Task
                                </Button>
                            </div>
                            <div className="grid grid-cols-1 gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {MOCK_PROJECT_SCOPE.map((task: any) => (
                                    <button key={task.id} onClick={() => setSelectedTaskDef(task)} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all text-left bg-white group shadow-sm">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gray-50 text-gray-500 group-hover:bg-blue-200 group-hover:text-blue-700">
                                                <CheckSquare className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{task.name}</p>
                                                <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                                                    <span className="uppercase font-bold tracking-wide">{task.category}</span>
                                                    <span>•</span>
                                                    <span>{task.estimatedHours} hrs est.</span>
                                                </div>
                                            </div>
                                        </div>
                                        <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-blue-500" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 2 & 3: Worker & Details */}
                    {(selectedTaskDef || editingTask) && (
                        <div className="space-y-6 flex-1 flex flex-col animate-in fade-in slide-in-from-right-4">
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2 pb-2 border-b border-gray-100">
                                {!editingTask && <button onClick={() => setSelectedTaskDef(null)} className="hover:underline">Select Task</button>}
                                {!editingTask && <ChevronRight className="h-3 w-3" />}
                                <span className="font-bold text-gray-900 text-lg">
                                    {selectedTaskDef?.id === 'custom' ? (editingTask ? 'Edit Custom Task' : 'New Custom Task') : selectedTaskDef.name}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
                                {/* Left Column */}
                                <div className="space-y-6">
                                    {/* Custom Name Input (Only if Custom) */}
                                    {selectedTaskDef?.id === 'custom' && (
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-900 uppercase">Task Title</label>
                                            <Input
                                                value={customTaskName}
                                                onChange={(e) => setCustomTaskName(e.target.value)}
                                                placeholder="e.g. Inspect Foundation"
                                                autoFocus={!editingTask}
                                            />
                                        </div>
                                    )}

                                    {/* Worker Selection */}
                                    <div className="space-y-3">
                                        <h4 className="font-bold text-gray-900 text-sm uppercas tracking-wide">Assign Worker</h4>
                                        <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                                            {mockWorkers.map((worker: any) => (
                                                <div
                                                    key={worker.id}
                                                    onClick={() => setSelectedWorkerId(worker.id)}
                                                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-3 ${selectedWorkerId === worker.id ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500' : 'border-gray-200 hover:border-gray-300'}`}
                                                >
                                                    <img src={worker.avatar} alt="" className="h-10 w-10 rounded-full object-cover border border-gray-200" />
                                                    <div className="flex-1">
                                                        <p className="text-sm font-bold text-gray-900">{worker.name}</p>
                                                        <p className="text-xs text-gray-500">{worker.role}</p>
                                                    </div>
                                                    {selectedWorkerId === worker.id && <div className="h-3 w-3 rounded-full bg-blue-500" />}
                                                </div>
                                            ))}
                                            <div
                                                onClick={() => setSelectedWorkerId('')}
                                                className={`p-3 rounded-xl border border-dashed cursor-pointer transition-all flex items-center gap-3 ${selectedWorkerId === '' ? 'border-gray-400 bg-gray-50' : 'border-gray-200'}`}
                                            >
                                                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center"><User className="h-5 w-5 text-gray-400" /></div>
                                                <p className="text-sm font-medium text-gray-500">Leave Unassigned</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Priority & Dates */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Priority</label>
                                            <select
                                                className="w-full text-sm border-gray-200 rounded-lg p-2.5 bg-gray-50"
                                                value={taskPriority}
                                                onChange={(e) => setTaskPriority(e.target.value as any)}
                                            >
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Due Date</label>
                                            <input
                                                type="date"
                                                className="w-full text-sm border-gray-200 rounded-lg p-2 bg-gray-50"
                                                value={taskDates.end}
                                                onChange={(e) => setTaskDates({ ...taskDates, end: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Task Details */}
                                <div className="space-y-5">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-900 uppercase flex items-center gap-2">
                                            Description / Instructions <AlertCircle className="h-3 w-3 text-gray-400" />
                                        </label>
                                        <textarea
                                            className="w-full rounded-xl border-gray-200 text-sm focus:border-blue-500 focus:ring-blue-500 min-h-[120px] p-4 bg-gray-50 resize-none shadow-inner"
                                            placeholder="Describe exactly what needs to be done..."
                                            value={taskDescription}
                                            onChange={(e) => setTaskDescription(e.target.value)}
                                        />
                                    </div>

                                    {/* Custom Value (Hidden from Worker) */}
                                    <div className="space-y-2 bg-red-50 p-3 rounded-xl border border-red-100">
                                        <label className="text-xs font-bold text-red-800 uppercase flex items-center justify-between mb-1">
                                            <span>Task Payment Value ($)</span>
                                            <span className="text-[9px] bg-white text-red-600 px-1.5 py-0.5 rounded border border-red-200 font-bold">HIDDEN FROM WORKER</span>
                                        </label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-red-300" />
                                            <Input
                                                className="pl-9 border-red-200 focus:border-red-500 focus:ring-red-200 bg-white"
                                                type="number"
                                                placeholder="0.00"
                                                value={taskValue}
                                                onChange={(e) => setTaskValue(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-900 uppercase">Reference Images</label>
                                        <div className="flex gap-2 flex-wrap">
                                            {taskImages.map((_, i) => (
                                                <div key={i} className="h-16 w-16 bg-gray-100 rounded-xl border border-gray-200 flex items-center justify-center relative group overflow-hidden">
                                                    <span className="text-[9px] text-gray-400">IMG {i + 1}</span>
                                                    <button onClick={() => setTaskImages(taskImages.filter((_, idx) => idx !== i))} className="absolute top-0 right-0 bg-red-500/80 text-white rounded-bl-lg p-1 opacity-0 group-hover:opacity-100 transition-all"><X className="h-3 w-3" /></button>
                                                </div>
                                            ))}
                                            <button
                                                onClick={() => setTaskImages([...taskImages, 'placeholder'])}
                                                className="h-16 w-16 bg-white border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50 transition-all"
                                            >
                                                <ImageIcon className="h-4 w-4 mb-1" />
                                                <span className="text-[8px] font-bold uppercase">Add</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100 flex justify-end gap-3 mt-auto">
                                <Button variant="outline" onClick={closeAssignTaskModal} className="h-11">Cancel</Button>
                                <Button onClick={handleFinalizeAssignment} className="bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-200 h-11 px-8 text-base font-bold">
                                    {editingTask ? 'Update Task' : 'Finalize Assignment'} <ChevronRight className="h-4 w-4 ml-1" />
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </Modal>

        </div>
    );
}
