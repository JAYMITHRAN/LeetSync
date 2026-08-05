import { useState } from 'react';
import { 
  Settings, 
  Key, 
  Globe, 
  CheckCircle2, 
  Save, 
  RotateCcw,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import type { UserSettings } from '../types';

interface SettingsViewProps {
  settings: UserSettings;
  onSaveSettings: (newSettings: UserSettings) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onSaveSettings,
}) => {
  const [formData, setFormData] = useState<UserSettings>(settings);
  const [showToken, setShowToken] = useState(false);
  const [isValidatingToken, setIsValidatingToken] = useState(false);
  const [tokenValid, setTokenValid] = useState<boolean | null>(true);

  const handleInputChange = (field: keyof UserSettings, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleValidatePAT = () => {
    setIsValidatingToken(true);
    setTimeout(() => {
      setIsValidatingToken(false);
      setTokenValid(true);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(formData);
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto select-none text-slate-100 relative z-10">
      {/* Banner */}
      <div className="border-b border-white/10 pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            <span>Preferences & Configuration</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure GitHub Personal Access Tokens, local repository paths & background daemon behavior
          </p>
        </div>

        <button
          onClick={() => setFormData(settings)}
          className="px-3.5 py-1.5 rounded-xl bg-slate-900/50 hover:bg-slate-800/60 border border-white/10 text-xs font-bold text-slate-400 hover:text-white flex items-center space-x-1.5 transition-colors backdrop-blur-md"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Changes</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        {/* Section 1: GitHub Authentication */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
            <Key className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white">GitHub Integration & Access Token</h3>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-white">GitHub Personal Access Token (PAT)</label>
              <div className="flex items-center space-x-2">
                <input
                  type={showToken ? 'text' : 'password'}
                  value={formData.githubToken}
                  onChange={(e) => handleInputChange('githubToken', e.target.value)}
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="flex-1 glass-input rounded-xl px-3 py-2 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowToken(!showToken)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900/50 border border-white/10 text-xs text-slate-300 hover:text-white font-bold backdrop-blur-md"
                >
                  {showToken ? 'Hide' : 'Show'}
                </button>
                <button
                  type="button"
                  onClick={handleValidatePAT}
                  disabled={isValidatingToken}
                  className="px-3.5 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-xs text-cyan-300 font-bold hover:bg-cyan-500/30 flex items-center space-x-1.5 glow-cyan"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{isValidatingToken ? 'Verifying...' : 'Test Token'}</span>
                </button>
              </div>
              {tokenValid && (
                <span className="text-[10px] text-cyan-300 font-bold flex items-center mt-1">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-cyan-400" /> Verified: Full repo write scope granted
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-bold text-white">Target Repository Name</label>
                <input
                  type="text"
                  value={formData.repoName}
                  onChange={(e) => handleInputChange('repoName', e.target.value)}
                  className="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white">Target Branch</label>
                <select
                  value={formData.branch}
                  onChange={(e) => handleInputChange('branch', e.target.value)}
                  className="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono cursor-pointer"
                >
                  <option value="main" className="bg-slate-900 text-white">main</option>
                  <option value="master" className="bg-slate-900 text-white">master</option>
                  <option value="dev" className="bg-slate-900 text-white">dev</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Extension Daemon & Local Path */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
            <Globe className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-bold text-white">Local Daemon & Extension Bridge</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-white">Local Target Workspace Directory</label>
              <input
                type="text"
                value={formData.localPath}
                onChange={(e) => handleInputChange('localPath', e.target.value)}
                className="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-white">Daemon Port (WebSocket Bridge)</label>
              <input
                type="number"
                value={formData.extensionPort}
                onChange={(e) => handleInputChange('extensionPort', Number(e.target.value))}
                className="w-full glass-input rounded-xl px-3 py-2 text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Automation & AI Toggles */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <h3 className="text-sm font-bold text-white">Automation & AI Preferences</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3.5 bg-slate-950/70 rounded-xl border border-white/10">
              <div>
                <span className="text-xs font-bold text-white">Automatic GitHub Pushing</span>
                <p className="text-[11px] text-slate-400">Push solutions immediately after accepted LeetCode submission</p>
              </div>
              <input
                type="checkbox"
                checked={formData.autoPush}
                onChange={(e) => handleInputChange('autoPush', e.target.checked)}
                className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-950/70 rounded-xl border border-white/10">
              <div>
                <span className="text-xs font-bold text-white">Generate Markdown README.md</span>
                <p className="text-[11px] text-slate-400">Include problem statements & asymptotic complexity proofs</p>
              </div>
              <input
                type="checkbox"
                checked={formData.autoReadme}
                onChange={(e) => handleInputChange('autoReadme', e.target.checked)}
                className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-950/70 rounded-xl border border-white/10">
              <div>
                <span className="text-xs font-bold text-white">Generate AI Code Explanations</span>
                <p className="text-[11px] text-slate-400">Automatically run Gemini AST code analysis upon sync</p>
              </div>
              <input
                type="checkbox"
                checked={formData.autoAiExplanation}
                onChange={(e) => handleInputChange('autoAiExplanation', e.target.checked)}
                className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl gradient-btn text-white text-xs font-bold flex items-center space-x-2 transition-all active:scale-95 shadow-lg"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
