import { Send, Paperclip, MoreVertical, ShieldAlert, Archive, Download, User } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Badge } from '@/shared/components/ui/Badge';
import { ChatConversation, ChatMessage } from '@/shared/types/entities';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/shared/utils';
import { format } from 'date-fns';

interface ChatWindowProps {
    conversation: ChatConversation;
    messages: ChatMessage[];
    onSendMessage: (content: string) => void;
    onCloseChat: (id: string) => void;
    onExport: (id: string) => void;
    currentUserId: string;
    currentUserRole: 'admin' | 'manager' | 'worker';
}

export function ChatWindow({
    conversation,
    messages,
    onSendMessage,
    onCloseChat,
    onExport,
    currentUserId,
    currentUserRole
}: ChatWindowProps) {
    const [messageText, setMessageText] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = () => {
        if (!messageText.trim()) return;
        onSendMessage(messageText);
        setMessageText('');
    };

    return (
        <Card className="h-full flex flex-col border-gray-100 shadow-sm overflow-hidden rounded-[24px]">
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
                <div className="flex items-center gap-3">
                    <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-xs",
                        conversation.type === 'individual' ? "bg-blue-500" :
                            conversation.type === 'project' ? "bg-orange-500" : "bg-purple-500"
                    )}>
                        {conversation.type === 'individual' ?
                            conversation.name.split(' ').map(n => n[0]).join('').toUpperCase() :
                            <Archive className="w-5 h-5" />
                        }
                    </div>
                    <div>
                        <h3 className="font-black text-gray-900 leading-tight">{conversation.name}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className={cn(
                                "w-2 h-2 rounded-full",
                                conversation.status === 'active' ? "bg-green-500" : "bg-gray-400"
                            )} />
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                                {conversation.status === 'active' ? 'Active Discussion' : 'Closed / Archived'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {currentUserRole === 'admin' && (
                        <>
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-9 gap-2 font-bold border-gray-100 text-xs rounded-xl hover:bg-gray-50"
                                onClick={() => onExport(conversation.id)}
                            >
                                <Download className="h-3.5 w-3.5" /> Export
                            </Button>
                            {conversation.status === 'active' && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-9 gap-2 font-bold border-red-50 text-red-600 rounded-xl hover:bg-red-50 hover:text-red-700 hover:border-red-100"
                                    onClick={() => onCloseChat(conversation.id)}
                                >
                                    <ShieldAlert className="h-3.5 w-3.5" /> Close Chat
                                </Button>
                            )}
                        </>
                    )}
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl">
                        <MoreVertical className="h-4 w-4 text-gray-400" />
                    </Button>
                </div>
            </div>

            {/* Messages Area */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/30"
            >
                {messages.length > 0 ? (
                    messages.map((msg, index) => {
                        const isMe = msg.senderId === currentUserId;
                        const showDate = index === 0 ||
                            format(new Date(messages[index - 1].timestamp), 'yyyy-MM-dd') !==
                            format(new Date(msg.timestamp), 'yyyy-MM-dd');

                        return (
                            <div key={msg.id} className="space-y-4">
                                {showDate && (
                                    <div className="flex justify-center">
                                        <span className="bg-white px-3 py-1 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-100 shadow-sm">
                                            {format(new Date(msg.timestamp), 'MMMM dd, yyyy')}
                                        </span>
                                    </div>
                                )}
                                <div className={cn(
                                    "flex gap-3",
                                    isMe ? "flex-row-reverse" : "flex-row"
                                )}>
                                    {!isMe && (
                                        <div className="w-8 h-8 rounded-lg bg-white border border-gray-100 flex items-center justify-center shrink-0">
                                            <User className="w-4 h-4 text-gray-400" />
                                        </div>
                                    )}
                                    <div className={cn(
                                        "max-w-[70%] space-y-1",
                                        isMe ? "items-end text-right" : "items-start text-left"
                                    )}>
                                        {!isMe && (
                                            <div className="flex items-center gap-2 mb-1 px-1">
                                                <span className="text-xs font-black text-gray-900">{msg.senderName}</span>
                                                <Badge className={cn(
                                                    "text-[9px] uppercase font-black px-1.5 h-4",
                                                    msg.senderRole === 'admin' ? "bg-red-50 text-red-700 border-red-100" :
                                                        msg.senderRole === 'manager' ? "bg-blue-50 text-blue-700 border-blue-100" :
                                                            "bg-gray-100 text-gray-600 border-gray-200"
                                                )}>
                                                    {msg.senderRole}
                                                </Badge>
                                            </div>
                                        )}
                                        <div className={cn(
                                            "p-3 rounded-2xl text-sm font-medium shadow-sm",
                                            isMe
                                                ? "bg-blue-600 text-white rounded-tr-none"
                                                : "bg-white text-gray-700 rounded-tl-none border border-gray-100"
                                        )}>
                                            {msg.content}
                                        </div>
                                        <span className="text-[10px] text-gray-400 font-bold px-1 mt-1 block">
                                            {format(new Date(msg.timestamp), 'HH:mm')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                        <Archive className="w-12 h-12 mb-3 text-gray-200" />
                        <p className="font-bold text-sm text-center">No messages yet.<br />Start the conversation!</p>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
                {conversation.status === 'closed' ? (
                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-center">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                            This conversation was closed by an Administrator.
                        </p>
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl hover:bg-gray-50 text-gray-400">
                            <Paperclip className="w-5 h-5" />
                        </Button>
                        <Input
                            placeholder="Type your message here..."
                            value={messageText}
                            onChange={(e) => setMessageText(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            className="flex-1 h-11 bg-gray-50 border-gray-100 focus:border-blue-200 rounded-xl font-medium"
                        />
                        <Button
                            onClick={handleSend}
                            className="h-11 w-11 p-0 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-100 rounded-xl"
                        >
                            <Send className="w-5 h-5" />
                        </Button>
                    </div>
                )}
            </div>
        </Card>
    );
}
