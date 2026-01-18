import { useState } from 'react';
import { Send, Paperclip, Search, Plus, Users } from 'lucide-react';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Badge } from '@/shared/components/ui/Badge';
import { mockConversations } from '@/services/mock/mockData';
import { ChatConversation, ChatMessage } from '@/shared/types';

export function ChatPage() {
    const [conversations] = useState<ChatConversation[]>(mockConversations);
    const [selectedConversation, setSelectedConversation] = useState<ChatConversation | null>(
        conversations[0] || null
    );
    const [messageText, setMessageText] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredConversations = conversations.filter(conv =>
        conv.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSendMessage = () => {
        if (!messageText.trim()) return;
        console.log('Sending message:', messageText);
        setMessageText('');
    };

    return (
        <div className="h-[calc(100vh-120px)]">
            <div className="grid grid-cols-12 gap-6 h-full">
                {/* Conversations List */}
                <div className="col-span-4">
                    <Card className="h-full flex flex-col">
                        <div className="p-4 border-b">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold">Messages</h2>
                                <Button size="sm">
                                    <Plus className="w-4 h-4 mr-2" />
                                    New Chat
                                </Button>
                            </div>
                            <Input
                                placeholder="Search conversations..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                startIcon={<Search className="w-4 h-4" />}
                            />
                        </div>
                        <div className="flex-1 overflow-y-auto">
                            {filteredConversations.map(conversation => (
                                <div
                                    key={conversation.id}
                                    onClick={() => setSelectedConversation(conversation)}
                                    className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${selectedConversation?.id === conversation.id ? 'bg-blue-50' : ''
                                        }`}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                                            {conversation.type === 'individual' ? (
                                                conversation.name.split(' ').map(n => n[0]).join('')
                                            ) : (
                                                <Users className="w-6 h-6" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-semibold truncate">{conversation.name}</span>
                                                {conversation.unreadCount > 0 && (
                                                    <Badge className="bg-blue-600 text-white ml-2">
                                                        {conversation.unreadCount}
                                                    </Badge>
                                                )}
                                            </div>
                                            {conversation.lastMessage && (
                                                <>
                                                    <p className="text-sm text-gray-600 truncate">
                                                        {conversation.lastMessage.content}
                                                    </p>
                                                    <span className="text-xs text-gray-500">
                                                        {new Date(conversation.lastMessage.timestamp).toLocaleString()}
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Chat Window */}
                <div className="col-span-8">
                    <Card className="h-full flex flex-col">
                        {selectedConversation ? (
                            <>
                                {/* Chat Header */}
                                <div className="p-4 border-b flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                                            {selectedConversation.type === 'individual' ? (
                                                selectedConversation.name.split(' ').map(n => n[0]).join('')
                                            ) : (
                                                <Users className="w-5 h-5" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{selectedConversation.name}</h3>
                                            <p className="text-sm text-gray-500">
                                                {selectedConversation.type === 'individual' ? 'Online' : `${selectedConversation.participants.length} members`}
                                            </p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">View Info</Button>
                                </div>

                                {/* Messages */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                    {/* Sample messages */}
                                    {[
                                        {
                                            sender: selectedConversation.name,
                                            content: selectedConversation.lastMessage?.content || 'Hello!',
                                            timestamp: selectedConversation.lastMessage?.timestamp || new Date().toISOString(),
                                            isMe: false
                                        },
                                        {
                                            sender: 'You',
                                            content: 'Thanks for the update!',
                                            timestamp: new Date().toISOString(),
                                            isMe: true
                                        }
                                    ].map((message, index) => (
                                        <div
                                            key={index}
                                            className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div className={`max-w-xs lg:max-w-md ${message.isMe ? 'order-2' : 'order-1'}`}>
                                                <div
                                                    className={`rounded-lg p-3 ${message.isMe
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gray-100 text-gray-900'
                                                        }`}
                                                >
                                                    <p>{message.content}</p>
                                                </div>
                                                <span className="text-xs text-gray-500 mt-1 block">
                                                    {new Date(message.timestamp).toLocaleTimeString()}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Message Input */}
                                <div className="p-4 border-t">
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm">
                                            <Paperclip className="w-5 h-5" />
                                        </Button>
                                        <Input
                                            placeholder="Type a message..."
                                            value={messageText}
                                            onChange={(e) => setMessageText(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                            className="flex-1"
                                        />
                                        <Button onClick={handleSendMessage}>
                                            <Send className="w-5 h-5" />
                                        </Button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex-1 flex items-center justify-center text-gray-500">
                                <div className="text-center">
                                    <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                                    <p>Select a conversation to start messaging</p>
                                </div>
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
}
