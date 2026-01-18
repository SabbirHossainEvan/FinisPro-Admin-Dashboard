import { useState, useRef, useEffect } from 'react';
import { Map, Plus, Edit, Trash2, Eye, EyeOff, Save, X, Navigation, AlertTriangle, Crosshair } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import { Select } from '@/shared/components/ui/Select';
import { Badge } from '@/shared/components/ui/Badge';
import { Table } from '@/shared/components/ui/Table';
import { mockProjects, mockAttendance, mockWorkers } from '@/services/mock/mockData';
import { LocationLog } from '@/shared/types';

// Helper to convert lat/lng to SVG coordinates (0-100 scale for simplicity in this mock)
interface Point {
    x: number;
    y: number;
}

export function GeofencingPage() {
    const [selectedProjectId, setSelectedProjectId] = useState(mockProjects[0]?.id || '');
    const [isDrawing, setIsDrawing] = useState(false);
    const [drawPoints, setDrawPoints] = useState<Point[]>([]);
    const [hoverPoint, setHoverPoint] = useState<Point | null>(null);
    const mapRef = useRef<HTMLDivElement>(null);

    const project = mockProjects.find(p => p.id === selectedProjectId);

    // Get project's worker logs
    const projectWorkerIds = mockWorkers.filter(w =>
        w.assignedProject === selectedProjectId ||
        w.assignedFloors?.some(f => f.startsWith(selectedProjectId)) // rough check
    ).map(w => w.id);

    const logs: Array<LocationLog & { workerName: string, status: string }> = [];
    mockAttendance.forEach(att => {
        if (projectWorkerIds.includes(att.workerId)) {
            // Add check-in location
            if (att.checkIn?.location) {
                logs.push({
                    timestamp: att.checkIn.location.timestamp,
                    location: att.checkIn.location,
                    workerName: att.workerName,
                    status: 'Check In'
                });
            }
            // Add tracking logs
            att.locations.forEach(loc => {
                logs.push({
                    ...loc,
                    workerName: att.workerName,
                    status: 'Tracking'
                });
            });
        }
    });

    // Sort logs by time (newest first)
    logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    const handleMapClick = (e: React.MouseEvent) => {
        if (!isDrawing || !mapRef.current) return;

        const rect = mapRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setDrawPoints([...drawPoints, { x, y }]);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDrawing || !mapRef.current) return;

        const rect = mapRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setHoverPoint({ x, y });
    };

    const handleSaveGeofence = () => {
        console.log("Saving geofence points:", drawPoints);
        setIsDrawing(false);
        setDrawPoints([]);
        alert("Geofence zone saved successfully!");
    };

    const toggleDrawingMode = () => {
        setIsDrawing(!isDrawing);
        setDrawPoints([]);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <PageHeader
                title="Geofencing & Location"
                description="Define project boundaries and monitor worker presence"
                icon={Map}
            >
                <div className="flex items-center gap-3">
                    <div className="w-64">
                        <Select
                            value={selectedProjectId}
                            onChange={(e) => {
                                setSelectedProjectId(e.target.value);
                                setDrawPoints([]);
                                setIsDrawing(false);
                            }}
                            options={mockProjects.map(proj => ({
                                value: proj.id,
                                label: proj.name
                            }))}
                        />
                    </div>
                    {isDrawing ? (
                        <>
                            <Button variant="outline" onClick={() => setIsDrawing(false)}>
                                <X className="w-4 h-4 mr-2" />
                                Cancel
                            </Button>
                            <Button onClick={handleSaveGeofence} disabled={drawPoints.length < 3}>
                                <Save className="w-4 h-4 mr-2" />
                                Save Zone
                            </Button>
                        </>
                    ) : (
                        <Button onClick={toggleDrawingMode}>
                            <Plus className="w-4 h-4 mr-2" />
                            New Zone
                        </Button>
                    )}
                </div>
            </PageHeader>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Map View */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="p-1 overflow-hidden border-2 border-gray-100">
                        <div className="relative bg-slate-50 w-full h-[500px]" ref={mapRef}>
                            {/* Map Background Grid/Image */}
                            <div
                                className="absolute inset-0 opacity-20 pointer-events-none"
                                style={{
                                    backgroundImage: 'linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)',
                                    backgroundSize: '40px 40px'
                                }}
                            />

                            {/* Interactive SVG Layer */}
                            <svg
                                width="100%"
                                height="100%"
                                className={`absolute inset-0 w-full h-full ${isDrawing ? 'cursor-crosshair' : 'cursor-default'}`}
                                onClick={handleMapClick}
                                onMouseMove={handleMouseMove}
                            >
                                {/* Static / Saved Geofence (if exists and not drawing new one) */}
                                {project?.geofence?.enabled && !isDrawing && (
                                    <polygon
                                        points="150,150 550,150 550,400 150,400" // Mock coordinates for demo
                                        fill="rgba(59, 130, 246, 0.2)"
                                        stroke="#3b82f6"
                                        strokeWidth="2"
                                        strokeDasharray="5,5"
                                    />
                                )}

                                {/* Drawing State */}
                                {isDrawing && (
                                    <>
                                        {/* Completed Lines */}
                                        <polyline
                                            points={drawPoints.map(p => `${p.x},${p.y}`).join(' ')}
                                            fill="rgba(59, 130, 246, 0.1)"
                                            stroke="#3b82f6"
                                            strokeWidth="2"
                                        />

                                        {/* Rubber Band Line to Mouse */}
                                        {drawPoints.length > 0 && hoverPoint && (
                                            <line
                                                x1={drawPoints[drawPoints.length - 1].x}
                                                y1={drawPoints[drawPoints.length - 1].y}
                                                x2={hoverPoint.x}
                                                y2={hoverPoint.y}
                                                stroke="#93c5fd"
                                                strokeWidth="2"
                                                strokeDasharray="4 4"
                                            />
                                        )}

                                        {/* Points */}
                                        {drawPoints.map((p, i) => (
                                            <circle key={i} cx={p.x} cy={p.y} r="4" fill="#2563eb" />
                                        ))}

                                        {/* Closing Hint */}
                                        {drawPoints.length > 2 && hoverPoint && (
                                            <line
                                                x1={hoverPoint.x}
                                                y1={hoverPoint.y}
                                                x2={drawPoints[0].x}
                                                y2={drawPoints[0].y}
                                                stroke={Math.abs(hoverPoint.x - drawPoints[0].x) < 20 && Math.abs(hoverPoint.y - drawPoints[0].y) < 20 ? "#10b981" : "transparent"}
                                                strokeWidth="2"
                                            />
                                        )}
                                    </>
                                )}

                                {/* Worker Pings (Mocked positions for visual flair) */}
                                {!isDrawing && (
                                    <>
                                        <circle cx="200" cy="200" r="6" fill="#10b981" className="animate-pulse">
                                            <title>Carlos Martinez - Active</title>
                                        </circle>
                                        <circle cx="450" cy="300" r="6" fill="#f59e0b">
                                            <title>David Chen - Idle</title>
                                        </circle>
                                    </>
                                )}
                            </svg>

                            {/* Map Controls / Legend */}
                            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-3 rounded-lg shadow-sm border border-gray-200">
                                <div className="text-xs font-medium text-gray-500 mb-2">Map Legend</div>
                                <div className="flex items-center gap-3 text-xs">
                                    <div className="flex items-center gap-1">
                                        <div className="w-3 h-3 bg-blue-500/20 border border-blue-500 rounded-sm"></div>
                                        <span>Active Zone</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <span>Worker (In Zone)</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                        <span>Worker (Outside)</span>
                                    </div>
                                </div>
                            </div>

                            {/* Drawing Instructions Overlay */}
                            {isDrawing && (
                                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg text-sm font-medium animate-in fade-in slide-in-from-top-2">
                                    Click on map to place fence points. Click Save when done.
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Zone Details */}
                    {project?.geofence && (
                        <Card className="p-6">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="text-lg font-semibold flex items-center gap-2">
                                        Zone Configuration
                                        {project.geofence.enabled ? (
                                            <Badge variant="success" className="ml-2">Active Monitor</Badge>
                                        ) : (
                                            <Badge variant="secondary" className="ml-2">Disabled</Badge>
                                        )}
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Defined on {new Date(project.geofence.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline">
                                        <EyeOff className="w-4 h-4 mr-2" />
                                        Disable
                                    </Button>
                                    <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50">
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Delete
                                    </Button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-6">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="text-sm text-gray-500">Total Area</div>
                                    <div className="text-xl font-bold text-gray-900">45,200 sq.ft</div>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="text-sm text-gray-500">Perimeter</div>
                                    <div className="text-xl font-bold text-gray-900">860 ft</div>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="text-sm text-gray-500">Center Point</div>
                                    <div className="text-lg font-medium text-gray-900">43.6332° N, -79.4186° W</div>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="text-sm text-gray-500">Monitoring Radius</div>
                                    <div className="text-lg font-medium text-gray-900">Precise Polygon</div>
                                </div>
                            </div>
                        </Card>
                    )}
                </div>

                {/* Sidebar - Logs */}
                <div className="space-y-6">
                    {/* Live Tracker Card */}
                    <Card className="p-4 bg-gray-900 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold flex items-center gap-2">
                                <Crosshair className="w-4 h-4 text-green-400" />
                                Live Tracker
                            </h3>
                            <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded">Live</span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-400">Workers on Site</span>
                                <span className="font-mono font-bold text-xl">12</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-400">Outside Zone</span>
                                <span className="font-mono font-bold text-xl text-yellow-400">0</span>
                            </div>
                            <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden mt-2">
                                <div className="bg-green-500 h-full w-[100%] animate-pulse"></div>
                            </div>
                        </div>
                    </Card>

                    {/* Location Logs */}
                    <Card className="flex-1 flex flex-col max-h-[600px]">
                        <div className="p-4 border-b">
                            <h3 className="font-semibold flex items-center gap-2">
                                <Navigation className="w-4 h-4" />
                                Location Logs
                            </h3>
                        </div>
                        <div className="overflow-y-auto flex-1 p-0">
                            {logs.length > 0 ? (
                                <div className="divide-y divide-gray-100">
                                    {logs.map((log, i) => (
                                        <div key={i} className="p-3 hover:bg-gray-50 transition-colors">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-medium text-sm text-gray-900">{log.workerName}</span>
                                                <Badge variant="outline" className="text-[10px]">
                                                    {log.status}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                                                <span>•</span>
                                                <span className="font-mono">{log.location.lat.toFixed(4)}, {log.location.lng.toFixed(4)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center text-gray-500 text-sm">
                                    No logs found for this project today.
                                </div>
                            )}
                        </div>
                        <div className="p-3 border-t bg-gray-50 text-center">
                            <Button variant="ghost" size="sm" className="w-full text-xs text-blue-600">
                                View Full History
                            </Button>
                        </div>
                    </Card>

                    {/* Alerts */}
                    <Card className="p-4 border-l-4 border-yellow-500">
                        <div className="flex gap-3">
                            <div className="p-2 bg-yellow-100 rounded-lg h-fit">
                                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 text-sm">Zone Violation Alert</h4>
                                <p className="text-xs text-gray-600 mt-1">
                                    Worker <strong>Mike Wilson</strong> was detected 50m outside the designated zone at 09:45 AM.
                                </p>
                                <Button size="sm" variant="ghost" className="mt-2 text-xs h-6 px-0 hover:bg-transparent text-blue-600">
                                    View Incident Details
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
