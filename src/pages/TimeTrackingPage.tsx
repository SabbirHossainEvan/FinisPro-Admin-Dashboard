import React, { useState } from 'react';
import { Clock, TrendingUp, Users, Calendar } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Tabs } from '../components/ui/Tabs';
import { PageHeader } from '../components/ui/PageHeader';

// Sub-components
import { AttendanceView } from '../components/time-tracking/AttendanceView';
import { SchedulesView } from '../components/time-tracking/SchedulesView';
import { RequestsView } from '../components/time-tracking/RequestsView';

export function TimeTrackingPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    // Default to 'overview' or read from URL 'tab' param
    const activeTab = searchParams.get('tab') || 'overview';

    const handleTabChange = (tabId: string) => {
        setSearchParams({ tab: tabId });
    };

    return (
        <div className="space-y-6">
            <PageHeader
                title="Time Tracking & Attendance"
                description="Monitor worker attendance, schedules, and location tracking"
                icon={Clock}
            >
                <div className="flex gap-3">
                    <Button variant="outline" onClick={() => handleTabChange('schedules')}>
                        <Calendar className="w-4 h-4 mr-2" />
                        Manage Schedules
                    </Button>
                    <Button onClick={() => handleTabChange('requests')}>
                        View Requests
                    </Button>
                </div>
            </PageHeader>

            {/* Content Tabs */}
            <Tabs
                tabs={[
                    { id: 'overview', label: 'Overview' },
                    { id: 'attendance', label: 'Attendance' },
                    { id: 'schedules', label: 'Schedules' },
                    { id: 'requests', label: 'Requests' }
                ]}
                activeTab={activeTab}
                onTabChange={handleTabChange}
            />

            {/* Overview Tab Content */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <Card className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-sm text-gray-600">Present Today</div>
                                    <div className="text-3xl font-bold text-green-600 mt-2">24</div>
                                </div>
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                    <Users className="w-6 h-6 text-green-600" />
                                </div>
                            </div>
                        </Card>

                        <Card className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-sm text-gray-600">Late Arrivals</div>
                                    <div className="text-3xl font-bold text-orange-600 mt-2">3</div>
                                </div>
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                                    <Clock className="w-6 h-6 text-orange-600" />
                                </div>
                            </div>
                        </Card>

                        <Card className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-sm text-gray-600">Absent Today</div>
                                    <div className="text-3xl font-bold text-red-600 mt-2">2</div>
                                </div>
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                    <Users className="w-6 h-6 text-red-600" />
                                </div>
                            </div>
                        </Card>

                        <Card className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-sm text-gray-600">Pending Requests</div>
                                    <div className="text-3xl font-bold text-blue-600 mt-2">5</div>
                                </div>
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                    <TrendingUp className="w-6 h-6 text-blue-600" />
                                </div>
                            </div>
                        </Card>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card className="p-6">
                            <h3 className="text-lg font-semibold mb-4">Today's Highlights</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                                    <div>
                                        <div className="font-medium">On Time Arrivals</div>
                                        <div className="text-sm text-gray-600">21 workers checked in on time</div>
                                    </div>
                                    <div className="text-2xl font-bold text-green-600">88%</div>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                                    <div>
                                        <div className="font-medium">Average Hours</div>
                                        <div className="text-sm text-gray-600">Average hours worked today</div>
                                    </div>
                                    <div className="text-2xl font-bold text-blue-600">8.2h</div>
                                </div>
                            </div>
                        </Card>

                        <Card className="p-6">
                            <h3 className="text-lg font-semibold mb-4">Recent Check-Ins</h3>
                            <div className="space-y-3">
                                {[
                                    { name: 'Carlos Martinez', time: '07:58 AM', status: 'On Time' },
                                    { name: 'David Chen', time: '08:15 AM', status: 'Late' },
                                    { name: 'Maria Rodriguez', time: '07:45 AM', status: 'On Time' }
                                ].map((entry, index) => (
                                    <div key={index} className="flex items-center justify-between py-2 border-b">
                                        <div>
                                            <div className="font-medium">{entry.name}</div>
                                            <div className="text-sm text-gray-500">{entry.time}</div>
                                        </div>
                                        <span className={`text-sm font-medium ${entry.status === 'On Time' ? 'text-green-600' : 'text-orange-600'}`}>
                                            {entry.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <Button variant="ghost" className="w-full mt-4" onClick={() => handleTabChange('attendance')}>
                                View All Activity
                            </Button>
                        </Card>
                    </div>
                </div>
            )}

            {/* Other Tabs */}
            {activeTab === 'attendance' && <AttendanceView />}
            {activeTab === 'schedules' && <SchedulesView />}
            {activeTab === 'requests' && <RequestsView />}
        </div>
    );
}
