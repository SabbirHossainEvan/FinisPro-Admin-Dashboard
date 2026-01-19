import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Badge } from '@/shared/components/ui/Badge';
import { Modal } from '@/shared/components/ui/Modal';
import { CheckCircle, XCircle, Clock, FileText, Image as ImageIcon } from 'lucide-react';

interface Submission {
    id: string;
    taskName: string;
    floor: string;
    room: string;
    workerName: string;
    submittedAt: string;
    status: 'pending' | 'approved' | 'rejected';
    images: string[];
    description: string;
    feedback?: string;
}

export function ProjectApprovals() {
    const [submissions, setSubmissions] = useState<Submission[]>([
        {
            id: 'sub1',
            taskName: 'Install Drywall',
            floor: 'Ground Floor',
            room: 'Living Room',
            workerName: 'Mike Builder',
            submittedAt: '2 hours ago',
            status: 'pending',
            images: ['/mock/drywall-1.jpg', '/mock/drywall-2.jpg'],
            description: 'Completed drywall installation for the north wall. Ready for taping.',
        },
        {
            id: 'sub2',
            taskName: 'Electrical Wiring',
            floor: 'Second Floor',
            room: 'Master Bedroom',
            workerName: 'Sarah Spark',
            submittedAt: '5 hours ago',
            status: 'pending',
            images: ['/mock/wiring-1.jpg'],
            description: 'Rough-in complete. Waiting for inspection.',
        },
        {
            id: 'sub3',
            taskName: 'Paint Walls',
            floor: 'Ground Floor',
            room: 'Kitchen',
            workerName: 'John Painter',
            submittedAt: '1 day ago',
            status: 'approved',
            images: [],
            description: 'First coat applied.',
        }
    ]);

    const [rejectModalOpen, setRejectModalOpen] = useState(false);
    const [selectedSubmissionId, setSelectedSubmissionId] = useState<string | null>(null);
    const [feedback, setFeedback] = useState('');

    const handleApprove = (id: string) => {
        setSubmissions(submissions.map(s =>
            s.id === id ? { ...s, status: 'approved' } : s
        ));
    };

    const openRejectModal = (id: string) => {
        setSelectedSubmissionId(id);
        setRejectModalOpen(true);
        setFeedback('');
    };

    const handleReject = () => {
        if (selectedSubmissionId) {
            setSubmissions(submissions.map(s =>
                s.id === selectedSubmissionId ? { ...s, status: 'rejected', feedback } : s
            ));
            setRejectModalOpen(false);
            setSelectedSubmissionId(null);
        }
    };

    const pendingSubmissions = submissions.filter(s => s.status === 'pending');
    const historySubmissions = submissions.filter(s => s.status !== 'pending');

    return (
        <div className="space-y-8">
            {/* Pending Approvals */}
            <section>
                <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Pending Approvals</h3>
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200">
                        {pendingSubmissions.length} Pending
                    </Badge>
                </div>

                {pendingSubmissions.length === 0 ? (
                    <Card className="border-dashed border-2 border-gray-200 bg-gray-50/50 p-8 text-center">
                        <div className="flex flex-col items-center justify-center gap-2">
                            <CheckCircle className="h-10 w-10 text-gray-300" />
                            <p className="text-gray-500 font-medium">No pending submissions.</p>
                        </div>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {pendingSubmissions.map((sub) => (
                            <Card key={sub.id} className="border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                                <CardHeader className="bg-gray-50/50 border-b border-gray-50 pb-3">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="text-base font-bold text-gray-900 flex items-center gap-2">
                                                {sub.taskName}
                                            </CardTitle>
                                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                <Clock className="h-3 w-3" /> Submitted {sub.submittedAt} by <span className="font-bold text-gray-700">{sub.workerName}</span>
                                            </p>
                                        </div>
                                        <Badge className="bg-blue-100 text-blue-700 border-none font-bold">Needs Review</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-5 space-y-4">
                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-wide bg-gray-50 p-2 rounded-lg inline-block">
                                        {sub.floor} <span className="text-gray-300">/</span> {sub.room}
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-sm text-gray-700 bg-white p-3 border border-gray-100 rounded-xl leading-relaxed">
                                            <span className="font-bold text-gray-900 block text-xs uppercase mb-1 flex items-center gap-1"><FileText className="h-3 w-3" /> Description</span>
                                            {sub.description}
                                        </p>
                                    </div>

                                    {sub.images.length > 0 && (
                                        <div>
                                            <p className="text-xs font-bold text-gray-900 uppercase mb-2 flex items-center gap-1"><ImageIcon className="h-3 w-3" /> Attachments</p>
                                            <div className="flex gap-2 overflow-x-auto pb-2">
                                                {sub.images.map((_img, idx) => (
                                                    <div key={idx} className="h-20 w-20 bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center border border-gray-200">
                                                        <span className="text-[9px] text-gray-400 font-bold">IMG {idx + 1}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex gap-3 pt-4 border-t border-gray-50">
                                        <Button
                                            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold shadow-green-200"
                                            onClick={() => handleApprove(sub.id)}
                                        >
                                            <CheckCircle className="h-4 w-4 mr-2" />
                                            Approve Work
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="flex-1 border-red-200 text-red-600 hover:bg-red-50 font-bold"
                                            onClick={() => openRejectModal(sub.id)}
                                        >
                                            <XCircle className="h-4 w-4 mr-2" />
                                            Reject
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </section>

            {/* History (Optional) */}
            {historySubmissions.length > 0 && (
                <section className="pt-8 border-t border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 text-gray-400">Past Approvals</h3>
                    <div className="space-y-4 opacity-75 grayscale hover:grayscale-0 transition-all duration-500">
                        {historySubmissions.map(sub => (
                            <div key={sub.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl">
                                <div className="flex items-center gap-4">
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${sub.status === 'approved' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                        {sub.status === 'approved' ? <CheckCircle className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">{sub.taskName}</p>
                                        <p className="text-xs text-gray-500">{sub.workerName} • {sub.floor} - {sub.room}</p>
                                    </div>
                                </div>
                                <Badge variant={sub.status === 'approved' ? 'outline' : 'destructive'}>
                                    {sub.status === 'approved' ? 'Approved' : 'Rejected'}
                                </Badge>
                            </div>
                        ))}
                    </div>
                </section>
            )}


            {/* Reject Modal */}
            <Modal
                isOpen={rejectModalOpen}
                onClose={() => setRejectModalOpen(false)}
                title="Reject Submission"
                maxWidth="md"
            >
                <div className="space-y-4">
                    <p className="text-sm text-gray-600">Please provide feedback for the worker on why this work is being rejected.</p>
                    <div>
                        <label className="text-xs font-bold text-gray-900 uppercase mb-2 block">Feedback / Reason</label>
                        <textarea
                            className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none h-32 resize-none bg-gray-50"
                            placeholder="e.g., The painting is uneven near the corners..."
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-gray-900 uppercase mb-2 block">Attach Evidence (Optional)</label>
                        <div className="flex gap-2">
                            <div className="h-16 w-16 bg-white border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center hover:border-red-400 hover:text-red-500 transition-colors cursor-pointer">
                                <ImageIcon className="h-4 w-4 mb-1" />
                                <span className="text-[8px] font-bold uppercase">Upload</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="outline" onClick={() => setRejectModalOpen(false)}>Cancel</Button>
                        <Button variant="destructive" onClick={handleReject} disabled={!feedback.trim()}>Confirm Rejection</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
