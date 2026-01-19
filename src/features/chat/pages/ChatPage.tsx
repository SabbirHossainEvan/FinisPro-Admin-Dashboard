import { useState, useMemo } from 'react';
import { ChatSidebar } from '../components/ChatSidebar';
import { ChatWindow } from '../components/ChatWindow';
import { NewChatModal } from '../components/NewChatModal';
import { mockChatConversations, mockChatMessages } from '@/services/mock/chatMockData';
import { ChatConversation, ChatMessage } from '@/shared/types/entities';

// Mocking Current User Context
const CURRENT_USER = {
    id: 'admin-1',
    name: 'Fajar Kun',
    role: 'admin' as const
};

export function ChatPage() {
    // State
    const [conversations, setConversations] = useState<ChatConversation[]>(mockChatConversations);
    const [messagesState, setMessagesState] = useState<Record<string, ChatMessage[]>>(mockChatMessages);
    const [selectedId, setSelectedId] = useState<string | null>(conversations[0]?.id || null);
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false);

    // Derived State
    const filteredConversations = useMemo(() => {
        return conversations.filter(conv => {
            const matchesFilter = activeFilter === 'all' || conv.type === activeFilter;
            const matchesSearch = conv.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesFilter && matchesSearch;
        }).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    }, [conversations, activeFilter, searchQuery]);

    const activeConversation = useMemo(() =>
        conversations.find(c => c.id === selectedId),
        [conversations, selectedId]);

    const activeMessages = selectedId ? messagesState[selectedId] || [] : [];

    // Handlers
    const handleSendMessage = (content: string) => {
        if (!selectedId) return;

        const newMessage: ChatMessage = {
            id: `msg-${Date.now()}`,
            conversationId: selectedId,
            senderId: CURRENT_USER.id,
            senderName: CURRENT_USER.name,
            senderRole: CURRENT_USER.role,
            content,
            timestamp: new Date().toISOString(),
            read: true
        };

        // Update Messages
        setMessagesState(prev => ({
            ...prev,
            [selectedId]: [...(prev[selectedId] || []), newMessage]
        }));

        // Update Conversation Last Message & unread counts
        setConversations(prev => prev.map(conv =>
            conv.id === selectedId ? {
                ...conv,
                lastMessage: newMessage,
                updatedAt: newMessage.timestamp
            } : conv
        ));
    };

    const handleCloseChat = (id: string) => {
        setConversations(prev => prev.map(conv =>
            conv.id === id ? { ...conv, status: 'closed' } : conv
        ));
    };

    const handleExport = (id: string) => {
        const msgs = messagesState[id] || [];
        const headers = ['Timestamp', 'Sender', 'Role', 'Content'];
        const rows = msgs.map(m => [m.timestamp, m.senderName, m.senderRole, `"${m.content.replace(/"/g, '""')}"`]);
        const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", `chat_export_${id}_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleStartNewChat = (contact: any, type: 'individual' | 'group' | 'project') => {
        // Check if individual chat already exists
        const existing = conversations.find(c =>
            c.type === 'individual' && c.participants.includes(contact.id)
        );

        if (existing) {
            setSelectedId(existing.id);
            return;
        }

        const newConv: ChatConversation = {
            id: `conv-${Date.now()}`,
            type,
            name: type === 'individual' ? `${contact.name} (${contact.role})` : `New ${type}`,
            participants: [CURRENT_USER.id, contact.id],
            unreadCount: 0,
            status: 'active',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        setConversations(prev => [newConv, ...prev]);
        setSelectedId(newConv.id);
    };

    return (
        <div className="h-[calc(100vh-140px)] flex gap-6">
            <div className="w-[380px] h-full">
                <ChatSidebar
                    conversations={filteredConversations}
                    selectedId={selectedId}
                    onSelect={(c) => setSelectedId(c.id)}
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onNewChat={() => setIsNewChatModalOpen(true)}
                />
            </div>

            <div className="flex-1 h-full">
                {activeConversation ? (
                    <ChatWindow
                        conversation={activeConversation}
                        messages={activeMessages}
                        onSendMessage={handleSendMessage}
                        onCloseChat={handleCloseChat}
                        onExport={handleExport}
                        currentUserId={CURRENT_USER.id}
                        currentUserRole={CURRENT_USER.role}
                    />
                ) : (
                    <div className="h-full bg-white border border-gray-100 rounded-[24px] flex items-center justify-center text-gray-400 font-bold p-12 text-center">
                        <div>
                            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-100">
                                <MessageSquareIcon className="w-8 h-8 text-gray-200" />
                            </div>
                            <p>Select a message to start<br />the conversation.</p>
                        </div>
                    </div>
                )}
            </div>

            <NewChatModal
                isOpen={isNewChatModalOpen}
                onClose={() => setIsNewChatModalOpen(false)}
                onStartChat={handleStartNewChat}
                currentUserRole={CURRENT_USER.role}
            />
        </div>
    );
}

function MessageSquareIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
    );
}
