import { useState } from 'react';
import { 
  GitBranch, 
  Globe, 
  RefreshCw, 
  Settings, 
  ChevronDown, 
  Layers,
  Code2,
  ExternalLink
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
  showEmptyState: boolean;
  onToggleEmptyState: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  userProfile,
  onNavigate,
  isSyncing,
  onTriggerSync,
  onToggleAutoSync,
  showEmptyState,
  onToggleEmptyState,
}) => {
  const [showRepoDropdown, setShowRepoDropdown] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const username = userProfile?.login || settings.repoName.split('/')[0] || 'JAYMITHRAN';

  return (
    <header className="h-14 glass-nav px-4 flex items-center justify-between shrink-0 z-30 select-none border-b border-white/10">
      {/* Left: Brand / Logo */}
      <div className="flex items-center space-x-6">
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

        {/* Current GitHub Repository Pill */}
        <div className="relative">
          <button
            onClick={() => setShowRepoDropdown(!showRepoDropdown)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900/50 hover:bg-slate-800/60 border border-white/10 text-xs font-mono transition-all text-white shadow-sm backdrop-blur-md hover:border-indigo-500/40"
          >
            <GitBranch className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-semibold text-white">{settings.repoName}</span>
            <span className="text-indigo-300 text-[10px] px-1.5 py-0.2 rounded bg-indigo-950/80 border border-indigo-500/30">
              :{settings.branch}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400 ml-1" />
          </button>

          {showRepoDropdown && (
            <div className="absolute top-full left-0 mt-2 w-64 bg-slate-900/85 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="px-2.5 py-2 border-b border-white/10 mb-1">
                <span className="text-[10px] font-semibold text-cyan-400 uppercase tracking-wider">
                  Target GitHub Repository
                </span>
                <p className="text-xs font-mono text-white truncate font-medium mt-0.5">
                  {settings.repoName}
                </p>
              </div>

              <div className="space-y-1">
                <button 
                  onClick={() => {
                    onNavigate('repository');
                    setShowRepoDropdown(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-indigo-500/20 text-xs text-slate-200 hover:text-white flex items-center justify-between transition-colors"
                >
                  <span>Repository Details & Tree</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </button>
                <button 
                  onClick={() => {
                    onNavigate('settings');
                    setShowRepoDropdown(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-xl hover:bg-indigo-500/20 text-xs text-slate-200 hover:text-white flex items-center justify-between transition-colors"
                >
                  <span>Configure Token & Target</span>
                  <Settings className="w-3 h-3 text-slate-400" />
                </button>
              </div>
            </div>
          )}
        </div>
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

        {/* Empty State Toggle Demo Button */}
        <button
          onClick={onToggleEmptyState}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium border backdrop-blur-md transition-all flex items-center space-x-1.5 ${
            showEmptyState 
              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 glow-rose' 
              : 'bg-slate-900/50 text-slate-300 border-white/10 hover:text-white hover:border-indigo-500/40'
          }`}
          title="Toggle Empty State Demo View"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{showEmptyState ? 'Empty State Active' : 'Demo Empty View'}</span>
        </button>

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
