import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
interface DashboardLayoutProps {
  children: React.ReactNode;
}
export function DashboardLayout({
  children
}: DashboardLayoutProps) {
  return <div className="min-h-screen bg-[#F9FAFB] font-sans">
      <Sidebar />
      <div className="pl-[280px]">
        <Header />
        <main className="p-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
          {children}
        </main>
      </div>
    </div>;
}