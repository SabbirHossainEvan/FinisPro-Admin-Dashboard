import { useState, useEffect, useRef } from 'react';
import { Search, Bell, ChevronDown, LogOut, Settings, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/shared/components/ui/Input';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/Avatar';
import { NotificationOverlay } from './NotificationOverlay';
import { SearchOverlay } from './SearchOverlay';
import { Dropdown } from '@/shared/components/ui/Dropdown';
import { Notification } from '@/shared/types';
import { cn } from '@/shared/utils';
import { ROUTES } from '@/config/routes';
import { useAppDispatch } from '@/store/hooks';
import { signOut } from '@/store/slices/authSlice';

const mockNotifications: Notification[] = [
  { id: '1', title: 'New Project Created', message: 'Skyline Tower project has been initialized.', type: 'info', timestamp: '2m ago', read: false },
  { id: '2', title: 'Payroll Approved', message: 'Week 42 payroll has been approved by Harvey Specter.', type: 'success', timestamp: '15m ago', read: false },
  { id: '3', title: 'Material Shortage', message: 'Steel Beams shortage flagged in Skyline Tower.', type: 'warning', timestamp: '1h ago', read: true },
];

const searchableItems = [
  { id: 'p1', title: 'Skyline Tower', category: 'Project' as const, path: '/projects/1' },
  { id: 'p2', title: 'Harbor View', category: 'Project' as const, path: '/projects/2' },
  { id: 'c1', title: 'Finis Ltd', category: 'Company' as const, path: '/companies/1' },
  { id: 'w1', title: 'Sarah Connor', category: 'Worker' as const, path: '/workforce/1' },
  { id: 'r1', title: 'Monthly Payroll Log', category: 'Report' as const, path: '/reports' },
];

interface HeaderProps {
  onMenuToggle: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(mockNotifications);

  const searchRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;
  const filteredResults = searchQuery.length > 1
    ? searchableItems.filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const profileItems = [
    {
      label: 'Settings',
      icon: Settings,
      onClick: () => navigate('/settings'),
    },
    {
      label: 'Logout',
      icon: LogOut,
      onClick: () => {
        dispatch(signOut());
        navigate(ROUTES.SIGN_IN);
      },
      variant: 'destructive' as const
    },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-gray-100 bg-white/80 px-4 sm:px-8 backdrop-blur-xl">
      <div className="flex items-center gap-3 sm:gap-4 flex-1">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-[#1D4F6D] transition-colors"
        >
          <Menu className="h-6 w-6" />
        </button>
        <h1 className="text-sm sm:text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2 truncate">
          <span className="hidden sm:inline">Welcome to </span>
          <span className="text-[#1D4F6D] font-extrabold px-1.5 py-0.5 rounded-lg bg-[#1D4F6D]/5 border border-[#1D4F6D]/10">Finis Ltd.</span>
          <span className="hidden lg:inline">Admin Dashboard</span>
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-6">
        {/* Mobile Search Toggle */}
        <button
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className={cn(
            "md:hidden relative rounded-xl p-2.5 transition-all duration-200",
            isSearchOpen ? "bg-blue-50 text-[#1D4F6D]" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
          )}
        >
          <Search className="h-5 w-5" />
        </button>

        {/* Global Search Overlay (Full screen on mobile when open) */}
        {isSearchOpen && (
          <div className="md:hidden fixed inset-0 z-[110] bg-white animate-in slide-in-from-top-4 duration-300">
            <div className="p-4 border-b border-gray-100 flex items-center gap-3">
              <button onClick={() => setIsSearchOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">
                <Menu className="h-6 w-6 rotate-90" /> {/* Back icon approximation */}
              </button>
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  autoFocus
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-11 bg-gray-50 border-transparent focus:bg-white transition-all rounded-xl"
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-xs font-bold text-[#1D4F6D] uppercase"
              >
                Close
              </button>
            </div>
            <div className="p-2">
              <SearchOverlay
                query={searchQuery}
                results={filteredResults}
                onClose={() => setIsSearchOpen(false)}
              />
            </div>
          </div>
        )}

        {/* Desktop Search */}
        <div className="relative w-64 xl:w-96 hidden md:block" ref={searchRef}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search projects, workers, or tasks..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              className="pl-10 h-11 bg-gray-50 border-transparent focus:bg-white transition-all rounded-xl focus:shadow-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 font-bold text-xs"
              >
                Clear
              </button>
            )}
          </div>
          {isSearchOpen && (
            <SearchOverlay
              query={searchQuery}
              results={filteredResults}
              onClose={() => setIsSearchOpen(false)}
            />
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className={cn(
                "relative rounded-xl p-2.5 transition-all duration-200",
                isNotificationsOpen ? "bg-blue-50 text-[#1D4F6D]" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-red-600 ring-2 ring-white animate-pulse" />
              )}
            </button>
            {isNotificationsOpen && (
              <NotificationOverlay
                notifications={notifications}
                onMarkAsRead={markAsRead}
                onMarkAllAsRead={markAllAsRead}
                onClose={() => setIsNotificationsOpen(false)}
              />
            )}
          </div>

          <div className="h-8 w-px bg-gray-200 mx-0 sm:mx-1" />

          <Dropdown
            align="right"
            items={profileItems}
            trigger={
              <button className="flex items-center gap-3 p-1.5 pl-3 rounded-2xl border border-gray-100 hover:bg-gray-50 hover:border-[#1D4F6D]/20 transition-all group">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-black text-gray-900 leading-none group-hover:text-[#1D4F6D] transition-colors">Sarah Connor</p>
                  <p className="text-[10px] text-gray-400 font-bold mt-1.5 leading-none">Admin User</p>
                </div>
                <Avatar className="h-9 w-9 border-2 border-white shadow-sm ring-1 ring-gray-100 group-hover:ring-[#1D4F6D]/20 transition-all">
                  <AvatarImage src="https://i.pravatar.cc/150?u=1" />
                  <AvatarFallback className="bg-gray-100 text-[10px] font-black">SC</AvatarFallback>
                </Avatar>
                <ChevronDown className="h-3.5 w-3.5 text-gray-400 group-hover:text-[#1D4F6D] transition-all" />
              </button>
            }
          />
        </div>
      </div>
    </header>
  );
}
