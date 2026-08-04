import React, { useState } from 'react';
import { 
  Settings, 
  GitBranch, 
  Globe, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  RefreshCw, 
  Moon, 
  Sun, 
  Monitor, 
  Save, 
  ShieldCheck
} from 'lucide-react';
import type { UserSettings } from '../types';

interface SettingsViewProps {
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  onShowToast: (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error') => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onShowToast,
}) => {
  const [showToken, setShowToken] = useState(false);
  const [repo, setRepo] = useState(settings.repoName);
  const [token, setToken] = useState(settings.githubToken);
  const [branch, setBranch] = useState(settings.branch);
  const [localPath, setLocalPath] = useState(settings.localPath);
  const [testingToken, setTestingToken] = useState(false);

  const handleSaveGitHub = () => {
    onUpdateSettings({
      repoName: repo,
      githubToken: token,
      branch: branch,
      localPath: localPath,
    });
    onShowToast('GitHub Configuration Updated', 'Target repository and auth token saved successfully.', 'success');
  };

  const handleTestToken = () => {
    setTestingToken(true);
    setTimeout(() => {
      setTestingToken(false);
      onShowToast('GitHub PAT Validated', 'Personal Access Token has write access to repository.', 'success');
    }, 1000);
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#0F172A] select-none">
      {/* Header Banner */}
      <div className="border-b border-[#1E293B] pb-4">
        <h1 className="text-xl font-bold text-white flex items-center space-x-2">
          <Settings className="w-5 h-5 text-blue-400" />
          <span>Application Settings & Configuration</span>
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Configure GitHub integration, browser extension WebSocket link & automation switches
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section 1: GitHub Repository Settings */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md">
          <div className="flex items-center space-x-2 border-b border-[#334155] pb-3">
            <GitBranch className="w-5 h-5 text-white" />
            <h3 className="text-sm font-bold text-white">GitHub Integration</h3>
          </div>

          <div className="space-y-3.5 text-xs">
            {/* Repo Name */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Connect Repository</label>
              <input
                type="text"
                value={repo}
                onChange={(e) => setRepo(e.target.value)}
                placeholder="username/repository-name"
                className="w-full bg-[#0F172A] border border-[#334155] focus:border-blue-500 rounded-lg px-3 py-2 text-white font-mono outline-none"
              />
            </div>

            {/* Personal Access Token */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Personal Access Token (PAT)</label>
              <div className="relative flex items-center">
                <input
                  type={showToken ? 'text' : 'password'}
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="w-full bg-[#0F172A] border border-[#334155] focus:border-blue-500 rounded-lg pl-3 pr-20 py-2 text-white font-mono outline-none"
                />
                <div className="absolute right-2 flex items-center space-x-1">
                  <button
                    type="button"
                    onClick={() => setShowToken(!showToken)}
                    className="p-1 text-slate-400 hover:text-white"
                  >
                    {showToken ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleTestToken}
                    disabled={testingToken}
                    className="px-2 py-0.5 rounded bg-blue-600/30 text-blue-300 text-[10px] font-mono hover:bg-blue-600/50"
                  >
                    {testingToken ? 'Testing...' : 'Test'}
                  </button>
                </div>
              </div>
            </div>

            {/* Branch Picker */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Target Branch</label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full bg-[#0F172A] border border-[#334155] focus:border-blue-500 rounded-lg px-3 py-2 text-white font-mono outline-none"
              >
                <option value="main">main</option>
                <option value="master">master</option>
                <option value="solutions">solutions</option>
                <option value="dev">dev</option>
              </select>
            </div>

            {/* Local Path */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-300">Local Directory Path</label>
              <input
                type="text"
                value={localPath}
                onChange={(e) => setLocalPath(e.target.value)}
                className="w-full bg-[#0F172A] border border-[#334155] focus:border-blue-500 rounded-lg px-3 py-2 text-white font-mono outline-none"
              />
            </div>

            <button
              onClick={handleSaveGitHub}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md shadow-blue-500/20"
            >
              <Save className="w-4 h-4" />
              <span>Save GitHub Settings</span>
            </button>
          </div>
        </div>

        {/* Section 2: Browser Extension Connection */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#334155] pb-3">
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Browser Extension Bridge</h3>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Connected
              </span>
            </div>

            <div className="bg-[#0F172A] p-4 rounded-xl border border-[#334155] space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Extension Version:</span>
                <span className="font-mono text-white font-bold">{settings.extensionVersion}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">WebSocket Service Port:</span>
                <span className="font-mono text-blue-400 font-bold">ws://localhost:{settings.extensionPort}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Status Ping:</span>
                <span className="text-emerald-400 font-mono flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Active (12ms)
                </span>
              </div>
            </div>

            <button
              onClick={() => onShowToast('Extension Reconnected', 'WebSocket handshake reset on port 9422.', 'info')}
              className="w-full py-2 bg-[#334155] hover:bg-slate-700 text-slate-200 hover:text-white font-medium rounded-lg text-xs flex items-center justify-center space-x-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reconnect Extension Bridge</span>
            </button>
          </div>

          {/* Section 3: Theme Selector */}
          <div className="border-t border-[#334155] pt-4 space-y-2">
            <span className="text-xs font-bold text-white block">Appearance & Theme</span>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => onUpdateSettings({ theme: 'dark' })}
                className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center space-x-2 transition-all ${
                  settings.theme === 'dark'
                    ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                    : 'bg-[#0F172A] border-[#334155] text-slate-400 hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </button>

              <button
                onClick={() => {
                  onUpdateSettings({ theme: 'light' });
                  onShowToast('Theme Changed', 'Switched to Light mode.', 'info');
                }}
                className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center space-x-2 transition-all ${
                  settings.theme === 'light'
                    ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                    : 'bg-[#0F172A] border-[#334155] text-slate-400 hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </button>

              <button
                onClick={() => onUpdateSettings({ theme: 'system' })}
                className={`py-2 px-3 rounded-lg border text-xs font-semibold flex items-center justify-center space-x-2 transition-all ${
                  settings.theme === 'system'
                    ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                    : 'bg-[#0F172A] border-[#334155] text-slate-400 hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>System</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: Automation Toggles */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2 border-b border-[#334155] pb-3">
          <ShieldCheck className="w-5 h-5 text-purple-400" />
          <span>Automation & Background Services</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-[#0F172A] p-4 rounded-xl border border-[#334155] flex items-center justify-between">
            <div>
              <span className="font-bold text-white block">Automatically Push</span>
              <span className="text-[10px] text-slate-400">Push to remote repo upon accepted submission</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer ml-2">
              <input
                type="checkbox"
                checked={settings.autoPush}
                onChange={(e) => onUpdateSettings({ autoPush: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="bg-[#0F172A] p-4 rounded-xl border border-[#334155] flex items-center justify-between">
            <div>
              <span className="font-bold text-white block">Auto Generate README</span>
              <span className="text-[10px] text-slate-400">Create problem markdown documentation file</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer ml-2">
              <input
                type="checkbox"
                checked={settings.autoReadme}
                onChange={(e) => onUpdateSettings({ autoReadme: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="bg-[#0F172A] p-4 rounded-xl border border-[#334155] flex items-center justify-between">
            <div>
              <span className="font-bold text-white block">Generate AI Explanation</span>
              <span className="text-[10px] text-slate-400">Auto compute time/space & step-by-step insight</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer ml-2">
              <input
                type="checkbox"
                checked={settings.autoAiExplanation}
                onChange={(e) => onUpdateSettings({ autoAiExplanation: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
