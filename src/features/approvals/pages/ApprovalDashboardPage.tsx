import { useState } from 'react';
import { CheckCircle, XCircle, Clock, Camera, ChevronRight, User } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { Badge } from '@/shared/components/ui/Badge';
import { Modal } from '@/shared/components/ui/Modal';
import { Input } from '@/shared/components/ui/Input';
import { Label } from '@/shared/components/ui/Label';
import { SEO } from '@/shared/components/seo/SEO';

interface TaskSubmission {
    id: string;
    taskName: string;
    projectName: string;
    workerName: string;
    date: string;
    status: 'pending' | 'approved' | 'rejected';
    photos: { before: string; after: string };
    internalValue: number;
}

const MOCK_SUBMISSIONS: TaskSubmission[] = [
    {
        id: 's1',
        taskName: 'Install Drywall - Room 101',
        projectName: 'Skyline Tower',
        workerName: 'John Doe',
        date: 'Jan 15, 2:30 PM',
        status: 'pending',
        internalValue: 450,
        photos: {
            before: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400',
            after: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400'
        }
    },
    {
        id: 's2',
        taskName: 'Electrical Rough-in',
        projectName: 'Harbor View',
        workerName: 'Mike Smith',
        date: 'Jan 15, 4:45 PM',
        status: 'pending',
        internalValue: 1200,
        photos: {
            before: 'https://images.unsplash.com/photo-1621905251189-08b9cdcb3356?auto=format&fit=crop&q=80&w=400',
            after: 'https://images.unsplash.com/photo-1621905252507-b35a5db2b97f?auto=format&fit=crop&q=80&w=400'
        }
    }
];

export function ApprovalDashboardPage() {
    const [submissions, setSubmissions] = useState<TaskSubmission[]>(MOCK_SUBMISSIONS);
    const [selectedSubmission, setSelectedSubmission] = useState<TaskSubmission | null>(null);
    const [rejectReason, setRejectReason] = useState('');
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

    const handleApprove = (id: string) => {
        setSubmissions(prev => prev.filter(s => s.id !== id));
        setSelectedSubmission(null);
        // In real app: API call to update status to 'approved'
    };

    const handleReject = () => {
        if (!selectedSubmission) return;
        setSubmissions(prev => prev.filter(s => s.id !== selectedSubmission.id));
        setIsRejectModalOpen(false);
        setSelectedSubmission(null);
        setRejectReason('');
        // In real app: API call to update status to 'rejected' with reason
    };

    return (
        <div className="space-y-8 pb-12">
            <SEO title="Approvals" description="Review task submissions from workers." />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Task Approvals</h1>
                    <p className="text-gray-500 font-medium">Review and approve completed work to release payments.</p>
                </div>
                <div className="flex gap-2">
                    <Badge variant="secondary" className="px-3 py-1 font-bold text-indigo-600 bg-indigo-50">
                        {submissions.length} Pending
                    </Badge>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* List */}
                <div className="space-y-4">
                    {submissions.length === 0 ? (
                        <Card className="p-12 text-center text-gray-400">
                            <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-200" />
                            <h3 className="text-lg font-bold text-gray-900">All Caught Up!</h3>
                            <p>No pending approvals at the moment.</p>
                        </Card>
                    ) : (submissions.map(sub => (
                        <Card
                            key={sub.id}
                            className={`p-4 cursor-pointer transition-all border-2 ${selectedSubmission?.id === sub.id ? 'border-indigo-600 shadow-md bg-indigo-50/20' : 'border-transparent hover:border-gray-200 hover:bg-gray-50'}`}
                            onClick={() => setSelectedSubmission(sub)}
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex gap-4">
                                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold shrink-0">
                                        {sub.workerName.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{sub.taskName}</h4>
                                        <p className="text-sm text-gray-500">{sub.projectName}</p>
                                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-400 font-medium uppercase tracking-wide">
                                            <span className="flex items-center gap-1"><User className="h-3 w-3" /> {sub.workerName}</span>
                                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {sub.date}</span>
                                        </div>
                                    </div>
                                </div>
                                <ChevronRight className={`h-5 w-5 text-gray-300 transition-transform ${selectedSubmission?.id === sub.id ? 'rotate-90 text-indigo-600' : ''}`} />
                            </div>
                        </Card>
                    )))}
                </div>

                {/* Detail View */}
                <div className="lg:pl-4">
                    {selectedSubmission ? (
                        <div className="sticky top-6 space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                            <Card className="p-6 border-indigo-100 shadow-lg">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">{selectedSubmission.taskName}</h2>
                                        <p className="text-gray-500">{selectedSubmission.projectName}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Task Value</span>
                                        <span className="text-2xl font-black text-indigo-600">${selectedSubmission.internalValue}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="space-y-2">
                                        <span className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                                            <Camera className="h-3 w-3" /> Before
                                        </span>
                                        <div className="aspect-video rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                                            <img src={selectedSubmission.photos.before} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Before" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <span className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                                            <Camera className="h-3 w-3" /> After
                                        </span>
                                        <div className="aspect-video rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                                            <img src={selectedSubmission.photos.after} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="After" />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-6 border-t border-gray-100">
                                    <Button
                                        variant="outline"
                                        className="flex-1 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
                                        onClick={() => setIsRejectModalOpen(true)}
                                    >
                                        <XCircle className="h-4 w-4 mr-2" />
                                        Reject
                                    </Button>
                                    <Button
                                        className="flex-[2] bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200"
                                        onClick={() => handleApprove(selectedSubmission.id)}
                                    >
                                        <CheckCircle className="h-4 w-4 mr-2" />
                                        Approve & Pay
                                    </Button>
                                </div>
                            </Card>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-3xl p-12 bg-gray-50/50">
                            <CheckCircle className="h-16 w-16 mb-4 text-gray-200" />
                            <p className="font-medium">Select a task to review details</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Reject Modal */}
            <Modal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} title="Reject Submission">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Reason for rejection</Label>
                        <Input
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="e.g. Photo unclear, work incomplete..."
                        />
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={() => setIsRejectModalOpen(false)}>Cancel</Button>
                        <Button variant="destructive" onClick={handleReject}>Confirm Rejection</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
