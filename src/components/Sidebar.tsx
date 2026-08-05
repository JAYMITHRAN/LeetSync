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
      badgeColor: 'bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold glow-rose'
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
      badgeColor: 'bg-indigo-500/20 text-cyan-300 border border-cyan-500/40 font-black glow-cyan'
    },
    {
      id: 'settings' as ActiveTab,
      label: 'Settings',
      icon: Settings,
    },
  ];

  return (
    <aside className="w-56 glass-sidebar flex flex-col justify-between p-3 shrink-0 select-none z-20">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] uppercase font-bold tracking-widest text-slate-400">
          Navigation
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id || (item.id === 'solutions' && activeTab === 'solution-detail');

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600/30 via-cyan-500/15 to-transparent text-white border border-cyan-500/40 font-bold shadow-lg shadow-cyan-500/10 backdrop-blur-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 transition-colors ${
                  isActive ? 'text-cyan-400 glow-cyan' : 'text-slate-400 group-hover:text-cyan-300'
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
      <div className="pt-3 border-t border-white/10">
        <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs font-bold text-white">Daemon Core</span>
            </div>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>PID: 9422</span>
            <span className="text-emerald-400 font-bold">Active</span>
          </div>

          <div className="w-full bg-slate-950/80 rounded-full h-1 overflow-hidden border border-white/5">
            <div className="bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 h-full w-full"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};
