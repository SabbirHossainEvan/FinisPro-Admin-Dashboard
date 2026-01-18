import { Bell, CheckCircle2, AlertTriangle, Info, XCircle, Check, ArrowRight } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Notification } from '@/shared/types';
import { cn } from '@/shared/utils';

interface NotificationOverlayProps {
    notifications: Notification[];
    onMarkAsRead: (id: string) => void;
    onMarkAllAsRead: () => void;
    onClose: () => void;
}

export function NotificationOverlay({ notifications, onMarkAsRead, onMarkAllAsRead }: NotificationOverlayProps) {
    const getIcon = (type: Notification['type']) => {
        switch (type) {
            case 'success': return <CheckCircle2 className="h-4 w-4 text-emerald-600" />;
            case 'warning': return <AlertTriangle className="h-4 w-4 text-amber-600" />;
            case 'error': return <XCircle className="h-4 w-4 text-rose-600" />;
            default: return <Info className="h-4 w-4 text-[#1D4F6D]" />;
        }
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="absolute right-0 top-[calc(100%+12px)] w-[calc(100vw-32px)] sm:w-[380px] bg-white rounded-2xl shadow-[0_24px_64px_-16px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300 z-[100]">
            <div className="p-6 border-b border-gray-50 bg-gray-50/20">
                <div className="flex items-center justify-between mb-0">
                    <div className="flex items-center gap-3">
                        <div className="h-9 w-9 bg-[#1D4F6D] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-900/10">
                            <Bell className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <h3 className="text-[14px] font-black text-gray-900 leading-none">Notifications</h3>
                            <p className="text-[9px] text-gray-400 font-bold mt-1.5">{unreadCount} unread entries</p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onMarkAllAsRead}
                        className="text-[9px] font-black uppercase tracking-widest text-[#1D4F6D] hover:bg-blue-50/50 h-7 px-3 rounded-lg"
                    >
                        Mark All
                    </Button>
                </div>
            </div>

            <div className="max-h-[380px] overflow-y-auto divide-y divide-gray-50 custom-scrollbar p-1.5 flex flex-col gap-0.5">
                {notifications.length === 0 ? (
                    <div className="p-12 text-center">
                        <div className="h-14 w-14 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Bell className="h-6 w-6 text-gray-200" />
                        </div>
                        <p className="text-[11px] font-bold text-gray-400">Inbox is clear</p>
                    </div>
                ) : (
                    notifications.map((notification) => (
                        <div
                            key={notification.id}
                            className={cn(
                                "p-4 flex gap-4 cursor-pointer transition-all rounded-xl group relative overflow-hidden",
                                notification.read ? "opacity-50 grayscale-[0.2]" : "bg-white hover:bg-gray-50"
                            )}
                            onClick={() => !notification.read && onMarkAsRead(notification.id)}
                        >
                            {/* Brand Navy Selection Indicator */}
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-[#1D4F6D] rounded-r-full transition-all group-hover:h-8" />

                            <div className={cn(
                                "h-10 w-10 rounded-xl flex flex-shrink-0 items-center justify-center shadow-sm border border-transparent transition-all group-hover:scale-105",
                                notification.type === 'success' ? "bg-emerald-50" :
                                    notification.type === 'warning' ? "bg-amber-50" :
                                        notification.type === 'error' ? "bg-rose-50" : "bg-blue-50"
                            )}>
                                {getIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2 mb-1">
                                    <p className="text-[12px] font-black text-gray-900 truncate leading-none">{notification.title}</p>
                                    <span className="text-[9px] font-bold text-gray-300 whitespace-nowrap uppercase tracking-tighter">{notification.timestamp}</span>
                                </div>
                                <p className="text-[11px] text-gray-500 font-bold leading-relaxed line-clamp-1">{notification.message}</p>
                            </div>
                            {!notification.read && (
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#1D4F6D] shadow-[0_0_6px_rgba(29,79,109,0.3)]" />
                            )}
                            {notification.read && (
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">
                                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            <div className="p-3 bg-gray-50/50">
                <Button
                    className="w-full h-10 bg-white border border-gray-100 text-[#1D4F6D] font-bold text-[9px] rounded-xl shadow-sm hover:shadow-md hover:bg-white transition-all gap-2"
                >
                    System Activity Logs
                    <ArrowRight className="h-3 w-3" />
                </Button>
            </div>
        </div>
    );
}
