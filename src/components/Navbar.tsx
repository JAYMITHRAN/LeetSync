import React, { useState } from 'react';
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
    <header className="h-14 glass-nav border-b border-[#1E293B] px-4 flex items-center justify-between shrink-0 z-30 select-none">
      {/* Left: Brand / Logo */}
      <div className="flex items-center space-x-6">
        <div 
          onClick={() => onNavigate('dashboard')}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#3B82F6] to-[#60A5FA] flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-bold text-base tracking-tight text-white group-hover:text-blue-400 transition-colors">
                LeetSync
              </span>
              <span className="text-[10px] uppercase tracking-widest font-semibold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Desktop
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono block -mt-0.5">
              v2.4.0 • Local Daemon
            </span>
          </div>
        </div>

        {/* Current GitHub Repository Pill */}
        <div className="relative">
          <button
            onClick={() => setShowRepoDropdown(!showRepoDropdown)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-xs font-mono transition-all text-slate-200"
          >
            <GitBranch className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-semibold text-slate-100">{settings.repoName}</span>
            <span className="text-slate-500 text-[10px] px-1 py-0.2 rounded bg-slate-800">
              :{settings.branch}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400 ml-1" />
          </button>

          {showRepoDropdown && (
            <div className="absolute top-full left-0 mt-1.5 w-64 bg-[#1E293B] border border-[#334155] rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="px-2 py-1.5 border-b border-[#334155] mb-1">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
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
                  className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-700/60 text-xs text-slate-200 flex items-center justify-between transition-colors"
                >
                  <span>Repository Details & Tree</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </button>
                <button 
                  onClick={() => {
                    onNavigate('settings');
                    setShowRepoDropdown(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-700/60 text-xs text-slate-200 flex items-center justify-between transition-colors"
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
        {/* Empty State Toggle Demo Button */}
        <button
          onClick={onToggleEmptyState}
          className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-all flex items-center space-x-1.5 ${
            showEmptyState 
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
              : 'bg-[#1E293B] text-slate-400 border-[#334155] hover:text-slate-200'
          }`}
          title="Toggle Empty State Demo View"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{showEmptyState ? 'Empty State Active' : 'Demo Empty View'}</span>
        </button>

        {/* Extension Connection Status */}
        <div 
          onClick={() => onNavigate('settings')}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#1E293B]/80 border border-[#334155] text-xs cursor-pointer hover:border-emerald-500/50 transition-colors"
        >
          <div className="relative flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow" />
            <span className="absolute w-3 h-3 rounded-full bg-emerald-500/30 animate-ping" />
          </div>
          <Globe className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-300 font-medium">Extension Connected</span>
          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-mono border border-emerald-500/20">
            {settings.extensionVersion}
          </span>
        </div>

        {/* Sync Status & Action */}
        <div className="flex items-center space-x-2 border-l border-[#334155] pl-3">
          <button
            onClick={onTriggerSync}
            disabled={isSyncing}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-2 shadow-sm transition-all ${
              isSyncing
                ? 'bg-blue-600/50 text-white cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-500 text-white active:scale-95 shadow-blue-500/25'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'spin-sync' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>

        {/* Profile Avatar & Dropdown */}
        <div className="relative border-l border-[#334155] pl-3">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center space-x-2 p-1 rounded-lg hover:bg-[#1E293B] transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center font-bold text-xs text-white shadow-md">
              AD
            </div>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showProfileMenu && (
            <div className="absolute top-full right-0 mt-1.5 w-56 bg-[#1E293B] border border-[#334155] rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="px-3 py-2 border-b border-[#334155] mb-1">
                <p className="text-xs font-bold text-white">Alex Developer</p>
                <p className="text-[11px] text-slate-400 font-mono">alex@dev.io</p>
              </div>
              <button 
                onClick={() => {
                  onNavigate('settings');
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-700/60 text-xs text-slate-200 flex items-center space-x-2"
              >
                <Settings className="w-3.5 h-3.5 text-slate-400" />
                <span>Application Settings</span>
              </button>
              <button 
                onClick={() => {
                  onNavigate('ai-insights');
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-700/60 text-xs text-slate-200 flex items-center space-x-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>AI Insights Engine</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
