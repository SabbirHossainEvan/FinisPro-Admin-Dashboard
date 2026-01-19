import { Search, Plus, Users, MessageSquare, Briefcase, User } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Badge } from '@/shared/components/ui/Badge';
import { ChatConversation } from '@/shared/types/entities';
import { cn } from '@/shared/utils';

interface ChatSidebarProps {
    conversations: ChatConversation[];
    selectedId: string | null;
    onSelect: (conv: ChatConversation) => void;
    activeFilter: string;
    onFilterChange: (filter: string) => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
    onNewChat: () => void;
}

export function ChatSidebar({
    conversations,
    selectedId,
    onSelect,
    activeFilter,
    onFilterChange,
    searchQuery,
    onSearchChange,
    onNewChat
}: ChatSidebarProps) {
    const filters = [
        { id: 'all', label: 'All', icon: MessageSquare },
        { id: 'individual', label: '1-to-1', icon: User },
        { id: 'group', label: 'Groups', icon: Users },
        { id: 'project', label: 'Projects', icon: Briefcase },
    ];

    return (
        <Card className="h-full flex flex-col border-gray-100 shadow-sm overflow-hidden rounded-[24px]">
            <div className="p-5 border-b border-gray-100 space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-black text-gray-900 tracking-tight">Messages</h2>
                    <Button
                        size="sm"
                        onClick={onNewChat}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-100 px-4"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        New
                    </Button>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        placeholder="Search chats..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="pl-10 bg-gray-50/50 border-gray-100 focus:border-blue-200 transition-all rounded-xl text-sm"
                    />
                </div>

                <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
                    {filters.map((f) => (
                        <button
                            key={f.id}
                            onClick={() => onFilterChange(f.id)}
                            className={cn(
                                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
                                activeFilter === f.id
                                    ? "bg-gray-900 text-white"
                                    : "text-gray-500 hover:bg-gray-100"
                            )}
                        >
                            <f.icon className="w-3.5 h-3.5" />
                            {f.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {conversations.length > 0 ? (
                    conversations.map((conv) => (
                        <div
                            key={conv.id}
                            onClick={() => onSelect(conv)}
                            className={cn(
                                "p-4 border-b border-gray-50 cursor-pointer transition-all hover:bg-gray-50/50",
                                selectedId === conv.id ? "bg-blue-50/50 border-l-4 border-l-blue-600" : "border-l-4 border-l-transparent"
                            )}
                        >
                            <div className="flex items-start gap-3">
                                <div className={cn(
                                    "w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-sm shrink-0",
                                    conv.type === 'individual' ? "bg-gradient-to-br from-blue-500 to-blue-600" :
                                        conv.type === 'project' ? "bg-gradient-to-br from-orange-500 to-red-500" :
                                            "bg-gradient-to-br from-purple-500 to-indigo-600"
                                )}>
                                    {conv.type === 'individual' ? (
                                        conv.name.split(' ').map(n => n[0]).join('').toUpperCase()
                                    ) : conv.type === 'project' ? (
                                        <Briefcase className="w-6 h-6" />
                                    ) : (
                                        <Users className="w-6 h-6" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-bold text-gray-900 truncate text-sm">{conv.name}</span>
                                        {conv.unreadCount > 0 && (
                                            <Badge className="bg-blue-600 text-white text-[10px] font-black h-5 px-1.5 min-w-[20px] justify-center">
                                                {conv.unreadCount}
                                            </Badge>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs text-gray-500 truncate font-medium flex-1 mr-2">
                                            {conv.lastMessage?.content}
                                        </p>
                                        <span className="text-[10px] text-gray-400 font-bold uppercase whitespace-nowrap">
                                            {conv.lastMessage ? new Date(conv.lastMessage.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' }) : ''}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="p-8 text-center">
                        <p className="text-gray-400 text-sm font-bold">No messages found</p>
                    </div>
                )}
            </div>
        </Card>
    );
}
