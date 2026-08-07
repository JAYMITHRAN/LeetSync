import { useState, useEffect } from 'react';
import { 
  Globe, 
  RefreshCw, 
  Settings, 
  Code2, 
  Clock,
  ChevronDown,
  FolderTree
} from 'lucide-react';
import type { UserSettings, ActiveTab } from '../types';
import type { GitHubUserProfile } from '../services/github';

interface NavbarProps {
  settings: UserSettings;
  activeTab: ActiveTab;
  userProfile?: GitHubUserProfile | null;
  onNavigate: (tab: ActiveTab) => void;
  isSyncing: boolean;
  onTriggerSync: () => void;
  onToggleAutoSync?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  activeTab,
  userProfile,
  onNavigate,
  isSyncing,
  onTriggerSync,
  onToggleAutoSync,
}) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDateTime = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }) + ' • ' + now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  const username = userProfile?.login || settings.repoName.split('/')[0] || 'JAYMITHRAN';

  return (
    <header className="h-14 glass-nav px-4 flex items-center justify-between shrink-0 z-30 select-none border-b border-white/10">
      {/* Left: Brand / Logo & Live Clock */}
      <div className="flex items-center space-x-4">
        <div 
          onClick={() => onNavigate('dashboard')}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 via-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-200 glow-indigo">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-base tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                LeetSync
              </span>
              <span className="text-[10px] uppercase tracking-widest font-bold px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                Desktop
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono block -mt-0.5">
              v2.4.0 • Daemon Active
            </span>
          </div>
        </div>

        {/* Live Date & Time Clock Badge */}
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1 rounded-xl bg-slate-900/60 border border-cyan-500/30 text-cyan-300 font-mono text-xs shadow-md glow-cyan">
          <Clock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="font-bold">{formattedDateTime}</span>
        </div>

        {/* LeetCode Repo Structure Button */}
        <button
          onClick={() => onNavigate('leetcode-repo')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center space-x-2 transition-all backdrop-blur-md ${
            activeTab === 'leetcode-repo'
              ? 'bg-gradient-to-r from-cyan-500/30 via-indigo-500/30 to-violet-500/30 text-white border border-cyan-400/60 shadow-lg shadow-cyan-500/20 glow-cyan'
              : 'bg-slate-900/70 hover:bg-slate-800/80 text-cyan-300 hover:text-white border border-cyan-500/30 hover:border-cyan-400/60'
          }`}
          title="Browse LeetCode Repository Structure"
        >
          <FolderTree className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>LeetCode Repo Structure</span>
          <span className="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded bg-cyan-400/20 text-cyan-200 border border-cyan-400/30">
            Git
          </span>
        </button>
      </div>

      {/* Middle/Right Controls */}
      <div className="flex items-center space-x-3">
        {/* Auto Sync Mode Toggle Button */}
        {onToggleAutoSync && (
          <button
            onClick={onToggleAutoSync}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border backdrop-blur-md transition-all flex items-center space-x-1.5 ${
              settings.autoPush
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 glow-emerald'
                : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
            }`}
            title="Toggle Auto Sync mode"
          >
            <span className={`w-2 h-2 rounded-full ${settings.autoPush ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
            <span>{settings.autoPush ? 'Auto Sync: ON' : 'Manual Sync Mode'}</span>
          </button>
        )}

        {/* Extension Connection Status */}
        <div 
          onClick={() => onNavigate('settings')}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900/50 border border-emerald-500/30 text-xs cursor-pointer hover:border-emerald-500/60 transition-colors backdrop-blur-md"
        >
          <div className="relative flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow" />
            <span className="absolute w-3 h-3 rounded-full bg-emerald-400/30 animate-ping" />
          </div>
          <Globe className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-white font-medium">Extension Connected</span>
          <span className="text-[10px] text-emerald-300 bg-emerald-500/20 px-1.5 py-0.5 rounded font-mono border border-emerald-500/40 font-bold">
            {settings.extensionVersion}
          </span>
        </div>

        {/* Sync Status & Action Button */}
        <div className="flex items-center space-x-2 border-l border-white/10 pl-3">
          <button
            onClick={onTriggerSync}
            disabled={isSyncing}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
              isSyncing
                ? 'bg-indigo-900/50 text-white cursor-not-allowed border border-indigo-500/30'
                : 'gradient-btn text-white active:scale-95'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'spin-sync' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>

        {/* Profile Avatar & Dropdown */}
        <div className="relative border-l border-white/10 pl-3">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center space-x-2 p-1 rounded-xl hover:bg-slate-800/50 transition-colors"
          >
            {userProfile?.avatarUrl ? (
              <img 
                src={userProfile.avatarUrl} 
                alt={username} 
                className="w-7 h-7 rounded-full border border-cyan-500/40 object-cover glow-cyan" 
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center font-black text-xs text-white shadow-md glow-cyan">
                {username.substring(0, 2).toUpperCase()}
              </div>
            )}
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute top-full right-0 mt-2 w-56 bg-slate-900/85 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="px-3 py-2 border-b border-white/10 mb-1">
                <p className="text-xs font-bold text-white">{username}</p>
                <p className="text-[11px] text-slate-400 font-mono">github.com/{username}</p>
              </div>
              <button 
                onClick={() => {
                  onNavigate('settings');
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-indigo-500/20 text-xs text-slate-200 hover:text-white flex items-center space-x-2"
              >
                <Settings className="w-3.5 h-3.5 text-cyan-400" />
                <span>Application Settings</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
