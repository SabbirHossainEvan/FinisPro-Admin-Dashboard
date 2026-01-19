import { Modal } from '@/shared/components/ui/Modal';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Search, User, ShieldCheck, HardHat, Briefcase } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/shared/utils';

interface Contact {
    id: string;
    name: string;
    role: 'admin' | 'manager' | 'worker';
}

const mockContacts: Contact[] = [
    { id: 'admin-1', name: 'Fajar Kun', role: 'admin' },
    { id: 'mng-1', name: 'John Doe', role: 'manager' },
    { id: 'mng-2', name: 'Jane Smith', role: 'manager' },
    { id: 'wrk-1', name: 'Mike Ross', role: 'worker' },
    { id: 'wrk-2', name: 'Sam Smith', role: 'worker' },
];

interface NewChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    onStartChat: (contact: Contact, type: 'individual' | 'group' | 'project') => void;
    currentUserRole: 'admin' | 'manager' | 'worker';
}

export function NewChatModal({ isOpen, onClose, onStartChat, currentUserRole }: NewChatModalProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState<'individual' | 'group' | 'project'>('individual');

    // RULES ENGINE
    const allowedContacts = mockContacts.filter(contact => {
        if (currentUserRole === 'admin') return true; // Admin -> anyone
        if (currentUserRole === 'manager') {
            return contact.role === 'admin' || contact.role === 'worker'; // Manager -> Admin & Workers
        }
        if (currentUserRole === 'worker') {
            return contact.role === 'manager'; // Worker -> Manager only
        }
        return false;
    }).filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const handleSelect = (contact: Contact) => {
        onStartChat(contact, selectedType);
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Start New Conversation"
            className="max-w-md"
        >
            <div className="space-y-6 pt-2">
                {/* Chat Type Selector */}
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { id: 'individual', label: '1-to-1', icon: User },
                        { id: 'group', label: 'Group', icon: ShieldCheck },
                        { id: 'project', label: 'Project', icon: Briefcase },
                    ].map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setSelectedType(t.id as any)}
                            className={cn(
                                "flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all gap-2",
                                selectedType === t.id
                                    ? "border-blue-600 bg-blue-50 text-blue-700 shadow-sm"
                                    : "border-gray-100 hover:border-gray-200 text-gray-400"
                            )}
                        >
                            <t.icon className="w-5 h-5" />
                            <span className="text-[10px] font-black uppercase tracking-wider">{t.label}</span>
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        placeholder="Search contacts..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-11 bg-gray-50 border-gray-100 focus:border-blue-200 rounded-xl font-medium"
                    />
                </div>

                {/* Contact List */}
                <div className="space-y-1 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1 mb-2">
                        Available Contacts ({allowedContacts.length})
                    </p>
                    {allowedContacts.map((contact) => (
                        <button
                            key={contact.id}
                            onClick={() => handleSelect(contact)}
                            className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors text-left group"
                        >
                            <div className="flex items-center gap-3">
                                <div className={cn(
                                    "w-10 h-10 rounded-xl flex items-center justify-center text-white font-black",
                                    contact.role === 'admin' ? "bg-red-500" :
                                        contact.role === 'manager' ? "bg-blue-500" : "bg-gray-500"
                                )}>
                                    {contact.role === 'admin' ? <ShieldCheck className="w-5 h-5" /> :
                                        contact.role === 'manager' ? <User className="w-5 h-5" /> :
                                            <HardHat className="w-5 h-5" />}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900 leading-tight">{contact.name}</p>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{contact.role}</p>
                                </div>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button size="sm" variant="ghost" className="text-blue-600 font-bold text-[10px] uppercase">
                                    Message
                                </Button>
                            </div>
                        </button>
                    ))}
                    {allowedContacts.length === 0 && (
                        <div className="text-center py-8">
                            <p className="text-sm text-gray-400 font-medium">No allowed contacts found.</p>
                        </div>
                    )}
                </div>
            </div>
        </Modal>
    );
}
