import { useState } from 'react';
import { 
  GitBranch, 
  Globe, 
  RefreshCw, 
  Settings, 
  ChevronDown, 
  Sparkles, 
  Layers,
  Code2,
  ExternalLink
} from 'lucide-react';
import type { UserSettings, ActiveTab } from '../types';

interface NavbarProps {
  settings: UserSettings;
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
  isSyncing: boolean;
  onTriggerSync: () => void;
  showEmptyState: boolean;
  onToggleEmptyState: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  onNavigate,
  isSyncing,
  onTriggerSync,
  showEmptyState,
  onToggleEmptyState,
}) => {
  const [showRepoDropdown, setShowRepoDropdown] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="h-14 glass-nav border-b border-[#261A36] px-4 flex items-center justify-between shrink-0 z-30 select-none bg-[#0C0C12]">
      {/* Left: Brand / Logo */}
      <div className="flex items-center space-x-6">
        <div 
          onClick={() => onNavigate('dashboard')}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#EF4444] via-[#A855F7] to-[#EC4899] flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform duration-200">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-base tracking-tight text-white group-hover:text-purple-400 transition-colors">
                LeetSync
              </span>
              <span className="text-[10px] uppercase tracking-widest font-bold px-1.5 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/30">
                Desktop
              </span>
            </div>
            <span className="text-[10px] text-zinc-400 font-mono block -mt-0.5">
              v2.4.0 • Daemon Active
            </span>
          </div>
        </div>

        {/* Current GitHub Repository Pill */}
        <div className="relative">
          <button
            onClick={() => setShowRepoDropdown(!showRepoDropdown)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#14141F] hover:bg-[#1E1E2D] border border-purple-500/30 text-xs font-mono transition-all text-white shadow-sm"
          >
            <GitBranch className="w-3.5 h-3.5 text-red-400" />
            <span className="font-semibold text-white">{settings.repoName}</span>
            <span className="text-purple-300 text-[10px] px-1.5 py-0.2 rounded bg-purple-950/80 border border-purple-700/50">
              :{settings.branch}
            </span>
            <ChevronDown className="w-3 h-3 text-zinc-400 ml-1" />
          </button>

          {showRepoDropdown && (
            <div className="absolute top-full left-0 mt-1.5 w-64 bg-[#12121A] border border-purple-500/40 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="px-2 py-1.5 border-b border-purple-900/40 mb-1">
                <span className="text-[10px] font-semibold text-red-400 uppercase tracking-wider">
                  Target GitHub Repository
                </span>
                <p className="text-xs font-mono text-white truncate font-medium">
                  {settings.repoName}
                </p>
              </div>

              <div className="space-y-1">
                <button 
                  onClick={() => {
                    onNavigate('repository');
                    setShowRepoDropdown(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-purple-950/50 text-xs text-zinc-200 hover:text-white flex items-center justify-between transition-colors"
                >
                  <span>Repository Details & Tree</span>
                  <ExternalLink className="w-3 h-3 text-zinc-400" />
                </button>
                <button 
                  onClick={() => {
                    onNavigate('settings');
                    setShowRepoDropdown(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-purple-950/50 text-xs text-zinc-200 hover:text-white flex items-center justify-between transition-colors"
                >
                  <span>Configure Token & Target</span>
                  <Settings className="w-3 h-3 text-zinc-400" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Middle/Right Controls */}
      <div className="flex items-center space-x-3">
        {/* Empty State Toggle Demo Button */}
        <button
          onClick={onToggleEmptyState}
          className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all flex items-center space-x-1.5 ${
            showEmptyState 
              ? 'bg-red-500/20 text-red-300 border-red-500/40 glow-red' 
              : 'bg-[#14141F] text-zinc-400 border-purple-900/30 hover:text-white hover:border-purple-500/40'
          }`}
          title="Toggle Empty State Demo View"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{showEmptyState ? 'Empty State Active' : 'Demo Empty View'}</span>
        </button>

        {/* Extension Connection Status */}
        <div 
          onClick={() => onNavigate('settings')}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#14141F] border border-red-500/30 text-xs cursor-pointer hover:border-red-500/60 transition-colors"
        >
          <div className="relative flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-slow" />
            <span className="absolute w-3 h-3 rounded-full bg-red-500/30 animate-ping" />
          </div>
          <Globe className="w-3.5 h-3.5 text-zinc-400" />
          <span className="text-white font-medium">Extension Connected</span>
          <span className="text-[10px] text-red-300 bg-red-500/20 px-1.5 py-0.5 rounded font-mono border border-red-500/40 font-bold">
            {settings.extensionVersion}
          </span>
        </div>

        {/* Sync Status & Action Button */}
        <div className="flex items-center space-x-2 border-l border-purple-950/80 pl-3">
          <button
            onClick={onTriggerSync}
            disabled={isSyncing}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-2 transition-all ${
              isSyncing
                ? 'bg-purple-900/50 text-white cursor-not-allowed border border-purple-500/30'
                : 'gradient-btn text-white active:scale-95'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'spin-sync' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>

        {/* Profile Avatar & Dropdown */}
        <div className="relative border-l border-purple-950/80 pl-3">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center space-x-2 p-1 rounded-lg hover:bg-[#14141F] transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#EF4444] to-[#9333EA] flex items-center justify-center font-black text-xs text-white shadow-md glow-purple">
              AD
            </div>
            <ChevronDown className="w-3 h-3 text-zinc-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute top-full right-0 mt-1.5 w-56 bg-[#12121A] border border-purple-500/40 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="px-3 py-2 border-b border-purple-900/40 mb-1">
                <p className="text-xs font-bold text-white">Alex Developer</p>
                <p className="text-[11px] text-zinc-400 font-mono">alex@dev.io</p>
              </div>
              <button 
                onClick={() => {
                  onNavigate('settings');
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-purple-950/50 text-xs text-zinc-200 hover:text-white flex items-center space-x-2"
              >
                <Settings className="w-3.5 h-3.5 text-red-400" />
                <span>Application Settings</span>
              </button>
              <button 
                onClick={() => {
                  onNavigate('ai-insights');
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-purple-950/50 text-xs text-zinc-200 hover:text-white flex items-center space-x-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>AI Insights Engine</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
