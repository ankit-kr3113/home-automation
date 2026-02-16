import React from 'react';
import { Home, LayoutGrid, Shield, Zap, Settings, Bell, HelpCircle, LogOut, LucideIcon } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  onShowNotifications: () => void;
  onShowSupport: () => void;
}

export const Sidebar = ({ 
  activeTab, 
  setActiveTab, 
  onLogout, 
  onShowNotifications, 
  onShowSupport 
}: SidebarProps) => {
  return (
    <>
      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex justify-around items-center p-3 z-50 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => setActiveTab('Dashboard')}
          className={cn("flex flex-col items-center gap-1", activeTab === 'Dashboard' ? "text-blue-600" : "text-slate-400")}
        >
          <LayoutGrid className="w-6 h-6" />
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('Rooms')}
          className={cn("flex flex-col items-center gap-1", activeTab === 'Rooms' ? "text-blue-600" : "text-slate-400")}
        >
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Rooms</span>
        </button>
        <button 
          onClick={() => setActiveTab('Security')}
          className={cn("flex flex-col items-center gap-1", activeTab === 'Security' ? "text-blue-600" : "text-slate-400")}
        >
          <Shield className="w-6 h-6" />
          <span className="text-[10px] font-medium">Security</span>
        </button>
        <button 
          onClick={() => setActiveTab('Energy')}
          className={cn("flex flex-col items-center gap-1", activeTab === 'Energy' ? "text-blue-600" : "text-slate-400")}
        >
          <Zap className="w-6 h-6" />
          <span className="text-[10px] font-medium">Energy</span>
        </button>
        <button 
          onClick={() => setActiveTab('Settings')}
          className={cn("flex flex-col items-center gap-1", activeTab === 'Settings' ? "text-blue-600" : "text-slate-400")}
        >
          <Settings className="w-6 h-6" />
          <span className="text-[10px] font-medium">Settings</span>
        </button>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 h-screen bg-white border-r border-slate-100 flex-col p-6 sticky top-0">
        <div 
          className="flex items-center gap-3 mb-10 px-2 cursor-pointer group" 
          onClick={() => setActiveTab('Dashboard')}
        >
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
            <Home className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">SmartHome</h1>
            <p className="text-xs text-slate-500 font-medium">Control Center</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <NavItem 
            icon={LayoutGrid} 
            label="Dashboard" 
            active={activeTab === 'Dashboard'} 
            onClick={() => setActiveTab('Dashboard')} 
          />
          <NavItem 
            icon={Home} 
            label="Rooms" 
            active={activeTab === 'Rooms'} 
            onClick={() => setActiveTab('Rooms')} 
          />
          <NavItem 
            icon={Shield} 
            label="Security" 
            active={activeTab === 'Security'} 
            onClick={() => setActiveTab('Security')} 
          />
          <NavItem 
            icon={Zap} 
            label="Energy" 
            active={activeTab === 'Energy'} 
            onClick={() => setActiveTab('Energy')} 
          />
          <NavItem 
            icon={Settings} 
            label="Settings" 
            active={activeTab === 'Settings'} 
            onClick={() => setActiveTab('Settings')} 
          />
        </nav>

        <div className="mt-auto space-y-2 pt-6 border-t border-slate-100">
          <NavItem 
            icon={Bell} 
            label="Notifications" 
            onClick={onShowNotifications} 
          />
          <NavItem 
            icon={HelpCircle} 
            label="Support" 
            onClick={onShowSupport} 
          />
          <NavItem 
            icon={LogOut} 
            label="Sign out" 
            onClick={onLogout} 
            className="text-red-500 hover:bg-red-50 hover:text-red-600"
          />
        </div>
      </aside>
    </>
  );
};

interface NavItemProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

const NavItem = ({ icon: Icon, label, active, onClick, className }: NavItemProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 w-full group",
        active 
          ? "bg-blue-50 text-blue-600 shadow-sm shadow-blue-50" 
          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
        className
      )}
    >
      <Icon className={cn(
        "w-5 h-5 transition-transform duration-200 group-hover:scale-110",
        active ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600",
        className && "group-hover:text-current"
      )} />
      <span className="font-bold text-sm">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 bg-blue-600 rounded-full" />}
    </button>
  );
};
