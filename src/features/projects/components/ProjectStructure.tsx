import { useState } from 'react';
import { Plus, Trash2, Edit, CheckCircle2, Circle } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Badge } from '@/shared/components/ui/Badge';

interface Room {
    id: string;
    number: string;
    status: 'pending' | 'in-progress' | 'completed';
    tasks: string[];
}

interface Floor {
    id: string;
    name: string;
    rooms: Room[];
}

export function ProjectStructure() {
    const [floors, setFloors] = useState<Floor[]>([
        {
            id: '1',
            name: 'Floor 1',
            rooms: [
                { id: '101', number: '101', status: 'completed', tasks: ['Flooring', 'Painting'] },
                { id: '102', number: '102', status: 'in-progress', tasks: ['Flooring'] },
            ]
        }
    ]);

    const [isAddingFloor, setIsAddingFloor] = useState(false);
    const [newFloorName, setNewFloorName] = useState('');

    const addFloor = () => {
        if (!newFloorName) return;
        setFloors([...floors, {
            id: Date.now().toString(),
            name: newFloorName,
            rooms: []
        }]);
        setNewFloorName('');
        setIsAddingFloor(false);
    };

    const addRooms = (floorId: string) => {
        const start = prompt('Enter start room number (e.g. 101):');
        const end = prompt('Enter end room number (e.g. 110):');

        if (!start || !end) return;

        const startNum = parseInt(start);
        const endNum = parseInt(end);

        const newRooms: Room[] = [];
        for (let i = startNum; i <= endNum; i++) {
            newRooms.push({
                id: `${floorId}-${i}`,
                number: i.toString(),
                status: 'pending',
                tasks: []
            });
        }

        setFloors(floors.map(f => f.id === floorId ? { ...f, rooms: [...f.rooms, ...newRooms] } : f));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Project Structure</h2>
                <Button onClick={() => setIsAddingFloor(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Floor
                </Button>
            </div>

            {isAddingFloor && (
                <Card className="p-4 border-blue-200 bg-blue-50">
                    <div className="flex gap-4 items-end">
                        <div className="flex-1 space-y-2">
                            <label className="text-sm font-medium">Floor Name</label>
                            <Input
                                value={newFloorName}
                                onChange={(e) => setNewFloorName(e.target.value)}
                                placeholder="e.g. Floor 2 / Basement"
                            />
                        </div>
                        <Button onClick={addFloor}>Save</Button>
                        <Button variant="outline" onClick={() => setIsAddingFloor(false)}>Cancel</Button>
                    </div>
                </Card>
            )}

            <div className="space-y-4">
                {floors.map(floor => (
                    <Card key={floor.id} className="overflow-hidden">
                        <div className="bg-gray-50 p-4 border-b flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <h3 className="font-bold text-gray-900">{floor.name}</h3>
                                <Badge variant="outline">{floor.rooms.length} Rooms</Badge>
                            </div>
                            <div className="flex gap-2">
                                <Button size="sm" variant="outline" onClick={() => addRooms(floor.id)}>
                                    <Plus className="h-3 w-3 mr-1" />
                                    Add Room Range
                                </Button>
                                <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                                {floor.rooms.map(room => (
                                    <div
                                        key={room.id}
                                        className={`p-3 rounded-xl border text-center transition-all cursor-pointer hover:shadow-md ${room.status === 'completed' ? 'bg-green-50 border-green-200 text-green-700' :
                                            room.status === 'in-progress' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                                                'bg-white border-gray-100'
                                            }`}
                                    >
                                        <div className="text-xs font-bold mb-1">UNIT</div>
                                        <div className="text-lg font-black">{room.number}</div>
                                        <div className="mt-2 flex justify-center gap-1">
                                            {room.status === 'completed' ? <CheckCircle2 className="h-3 w-3" /> : <Circle className="h-3 w-3" />}
                                        </div>
                                    </div>
                                ))}
                                {floor.rooms.length === 0 && (
                                    <div className="col-span-full py-8 text-center text-gray-400 text-sm italic">
                                        No rooms added to this floor yet.
                                    </div>
                                )}
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
