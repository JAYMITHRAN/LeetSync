import React from 'react';
import { 
  LayoutDashboard, 
  RefreshCw, 
  GitBranch, 
  Code2, 
  BarChart3, 
  Sparkles, 
  Settings, 
  Cpu
} from 'lucide-react';
import type { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
  queueCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onNavigate,
  queueCount
}) => {
  const menuItems = [
    {
      id: 'dashboard' as ActiveTab,
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'queue' as ActiveTab,
      label: 'Sync Queue',
      icon: RefreshCw,
      badge: queueCount > 0 ? queueCount : undefined,
      badgeColor: 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
    },
    {
      id: 'repository' as ActiveTab,
      label: 'Repository',
      icon: GitBranch,
    },
    {
      id: 'solutions' as ActiveTab,
      label: 'Solutions',
      icon: Code2,
    },
    {
      id: 'statistics' as ActiveTab,
      label: 'Statistics',
      icon: BarChart3,
    },
    {
      id: 'ai-insights' as ActiveTab,
      label: 'AI Insights',
      icon: Sparkles,
      badge: 'NEW',
      badgeColor: 'bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold'
    },
    {
      id: 'settings' as ActiveTab,
      label: 'Settings',
      icon: Settings,
    },
  ];

  return (
    <aside className="w-56 bg-[#111827] border-r border-[#1E293B] flex flex-col justify-between p-3 shrink-0 select-none z-20">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] uppercase font-bold tracking-widest text-slate-500">
          Navigation
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id || (item.id === 'solutions' && activeTab === 'solution-detail');

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-150 group ${
                isActive
                  ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#1E293B]/70 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 transition-colors ${
                  isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-200'
                }`} />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Service Status */}
      <div className="pt-3 border-t border-[#1E293B]">
        <div className="bg-[#1E293B]/60 border border-[#334155] rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs font-semibold text-slate-200">Local Service</span>
            </div>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>Daemon PID: 9422</span>
            <span className="text-emerald-400 font-semibold">Active</span>
          </div>

          <div className="w-full bg-[#0F172A] rounded-full h-1 overflow-hidden">
            <div className="bg-emerald-500 h-full w-full"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};
