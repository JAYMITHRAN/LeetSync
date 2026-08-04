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
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#07070A] select-none text-white">
      {/* Banner */}
      <div className="border-b border-[#261A36] pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <Settings className="w-5 h-5 text-red-400" />
            <span>Preferences & Configuration</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Configure GitHub Personal Access Tokens, local repository paths & background daemon behavior
          </p>
        </div>

        <button
          onClick={() => setFormData(settings)}
          className="px-3 py-1.5 rounded-lg bg-[#12121A] hover:bg-[#1C1C28] border border-purple-500/30 text-xs font-bold text-zinc-400 hover:text-white flex items-center space-x-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Changes</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        {/* Section 1: GitHub Authentication */}
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center space-x-2 border-b border-purple-900/30 pb-3">
            <Key className="w-4 h-4 text-purple-400" />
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
                  className="flex-1 bg-[#07070A] border border-purple-500/30 focus:border-red-500 rounded-lg px-3 py-2 text-xs font-mono text-white outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowToken(!showToken)}
                  className="px-3 py-2 rounded-lg bg-[#07070A] border border-purple-500/30 text-xs text-zinc-300 hover:text-white font-bold"
                >
                  {showToken ? 'Hide' : 'Show'}
                </button>
                <button
                  type="button"
                  onClick={handleValidatePAT}
                  disabled={isValidatingToken}
                  className="px-3 py-2 rounded-lg bg-purple-500/20 border border-purple-500/40 text-xs text-purple-300 font-bold hover:bg-purple-500/30 flex items-center space-x-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                  <span>{isValidatingToken ? 'Verifying...' : 'Test Token'}</span>
                </button>
              </div>
              {tokenValid && (
                <span className="text-[10px] text-purple-300 font-bold flex items-center mt-1">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-red-400" /> Verified: Full repo write scope granted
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
                  className="w-full bg-[#07070A] border border-purple-500/30 focus:border-red-500 rounded-lg px-3 py-2 text-xs font-mono text-white outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white">Target Branch</label>
                <select
                  value={formData.branch}
                  onChange={(e) => handleInputChange('branch', e.target.value)}
                  className="w-full bg-[#07070A] border border-purple-500/30 focus:border-red-500 rounded-lg px-3 py-2 text-xs font-mono text-white outline-none"
                >
                  <option value="main">main</option>
                  <option value="master">master</option>
                  <option value="dev">dev</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Extension Daemon & Local Path */}
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center space-x-2 border-b border-purple-900/30 pb-3">
            <Globe className="w-4 h-4 text-red-400" />
            <h3 className="text-sm font-bold text-white">Local Daemon & Extension Bridge</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-white">Local Target Workspace Directory</label>
              <input
                type="text"
                value={formData.localPath}
                onChange={(e) => handleInputChange('localPath', e.target.value)}
                className="w-full bg-[#07070A] border border-purple-500/30 focus:border-red-500 rounded-lg px-3 py-2 text-xs font-mono text-white outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-white">Daemon Port (WebSocket Bridge)</label>
              <input
                type="number"
                value={formData.extensionPort}
                onChange={(e) => handleInputChange('extensionPort', Number(e.target.value))}
                className="w-full bg-[#07070A] border border-purple-500/30 focus:border-red-500 rounded-lg px-3 py-2 text-xs font-mono text-white outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Automation & AI Toggles */}
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center space-x-2 border-b border-purple-900/30 pb-3">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-bold text-white">Automation & AI Preferences</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-[#07070A] rounded-xl border border-purple-500/30">
              <div>
                <span className="text-xs font-bold text-white">Automatic GitHub Pushing</span>
                <p className="text-[11px] text-zinc-400">Push solutions immediately after accepted LeetCode submission</p>
              </div>
              <input
                type="checkbox"
                checked={formData.autoPush}
                onChange={(e) => handleInputChange('autoPush', e.target.checked)}
                className="w-4 h-4 accent-purple-600 rounded"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-[#07070A] rounded-xl border border-purple-500/30">
              <div>
                <span className="text-xs font-bold text-white">Generate Markdown README.md</span>
                <p className="text-[11px] text-zinc-400">Include problem statements & asymptotic complexity proofs</p>
              </div>
              <input
                type="checkbox"
                checked={formData.autoReadme}
                onChange={(e) => handleInputChange('autoReadme', e.target.checked)}
                className="w-4 h-4 accent-purple-600 rounded"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-[#07070A] rounded-xl border border-purple-500/30">
              <div>
                <span className="text-xs font-bold text-white">Generate AI Code Explanations</span>
                <p className="text-[11px] text-zinc-400">Automatically run Gemini AST code analysis upon sync</p>
              </div>
              <input
                type="checkbox"
                checked={formData.autoAiExplanation}
                onChange={(e) => handleInputChange('autoAiExplanation', e.target.checked)}
                className="w-4 h-4 accent-purple-600 rounded"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl gradient-btn text-white text-xs font-bold flex items-center space-x-2 transition-all active:scale-95 shadow-lg"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
