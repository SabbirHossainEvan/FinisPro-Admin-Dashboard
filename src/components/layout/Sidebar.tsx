import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import {
  LayoutDashboard, Building2, Users, HardHat,
  Settings, Moon, LogOut, UserCog,
  Clock, DollarSign, MapPin, Receipt, MessageSquare, Building, FileBarChart
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/Avatar';

const menuItems = [
  {
    section: 'MAIN MENU',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
      { icon: Building2, label: 'Projects', path: '/projects' },
      { icon: Users, label: 'Companies', path: '/companies' },
      { icon: HardHat, label: 'Workforce', path: '/workforce' }
    ]
  },
  {
    section: 'TEAM MANAGEMENT',
    items: [
      { icon: UserCog, label: 'Admins', path: '/admins' },
      { icon: Users, label: 'Managers', path: '/managers' }
    ]
  },
  {
    section: 'TIME & PAYROLL',
    items: [
      { icon: Clock, label: 'Time Tracking', path: '/time-tracking' },
      { icon: DollarSign, label: 'Payroll', path: '/payroll' },
      { icon: MapPin, label: 'Geofencing', path: '/geofencing' }
    ]
  },
  {
    section: 'FINANCIAL',
    items: [
      { icon: Receipt, label: 'Expenses', path: '/expenses' },
      { icon: FileBarChart, label: 'Reports', path: '/reports' }
    ]
  },
  {
    section: 'TOOLS',
    items: [
      { icon: MessageSquare, label: 'Messages', path: '/chat' }
    ]
  },
  {
    section: 'SAAS MANAGEMENT',
    items: [
      { icon: Building, label: 'Tenants', path: '/tenants' },
      { icon: DollarSign, label: 'Subscription Plans', path: '/subscription-plans' }
    ]
  }
];
export function Sidebar() {
  return <aside className="fixed left-0 top-0 z-40 h-screen w-[280px] border-r border-gray-100 bg-white text-gray-600 flex flex-col">
    {/* Logo */}
    <div className="flex h-24 items-center justify-center px-6 py-4 border-b border-gray-50">
      <img
        src="/finis 1.svg"
        alt="Finis"
        className="h-16 w-auto min-w-[140px] max-w-[200px] object-contain transition-transform hover:scale-105 duration-300"
      />
    </div>

    {/* Navigation */}
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8">
      {menuItems.map(section => <div key={section.section}>
        <h3 className="mb-4 px-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
          {section.section}
        </h3>
        <div className="space-y-1">
          {section.items.map(item => <NavLink key={item.path} to={item.path} className={({
            isActive
          }) => cn('flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200', isActive ? 'bg-blue-50 text-primary shadow-sm ring-1 ring-blue-100' : 'hover:bg-gray-50 hover:text-gray-900')}>
            <item.icon className="h-5 w-5" />
            <span className="flex-1">{item.label}</span>
          </NavLink>)}
        </div>
      </div>)}

      {/* Others Section */}
      <div>
        <h3 className="mb-4 px-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
          OTHERS
        </h3>
        <div className="space-y-1">
          <NavLink to="/settings" className={({
            isActive
          }) => cn('flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200', isActive ? 'bg-blue-50 text-primary shadow-sm ring-1 ring-blue-100' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900')}>
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </NavLink>

          <div className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 cursor-pointer">
            <div className="flex items-center gap-3">
              <Moon className="h-5 w-5" />
              <span>Dark Mode</span>
            </div>
            <div className="h-5 w-9 rounded-full bg-gray-200 p-1">
              <div className="h-3 w-3 rounded-full bg-white shadow-sm" />
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* User Profile */}
    <div className="border-t border-gray-100 p-4 m-4 bg-gray-50 rounded-xl">
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
          <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
          <AvatarFallback>FK</AvatarFallback>
        </Avatar>
        <div className="flex-1 overflow-hidden">
          <p className="truncate text-sm font-semibold text-gray-900">
            Fajar Kun
          </p>
          <p className="truncate text-xs text-gray-500">fajar@finis.com</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </div>
  </aside>;
}