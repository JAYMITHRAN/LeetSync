import { useState } from 'react';
import { 
  GitBranch, 
  Folder, 
  FileCode, 
  GitCommit, 
  Check, 
  ChevronRight, 
  ChevronDown, 
  ExternalLink, 
  Copy, 
  HardDrive,
  Settings,
  FolderOpen
} from 'lucide-react';
import type { UserSettings, CommitItem, FileTreeNode, Problem, ActiveTab } from '../types';

interface RepositoryViewProps {
  settings: UserSettings;
  commits: CommitItem[];
  fileTree: FileTreeNode;
  problems: Problem[];
  onSelectProblem: (problem: Problem) => void;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const RepositoryView: React.FC<RepositoryViewProps> = ({
  settings,
  commits,
  fileTree,
  problems,
  onSelectProblem,
  onUpdateSettings,
  onNavigate,
}) => {
  const [template, setTemplate] = useState(settings.commitTemplate);
  const [copiedPath, setCopiedPath] = useState(false);
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({
    '/': true,
    '/python': true,
    '/cpp': true,
    '/typescript': true,
  });

  const toggleFolder = (path: string) => {
    setOpenFolders(prev => ({ ...prev, [path]: !prev[path] }));
  };

  const handleCopyPath = () => {
    navigator.clipboard.writeText(`https://github.com/${settings.repoName}`);
    setCopiedPath(true);
    setTimeout(() => setCopiedPath(false), 2000);
  };

  // Recursive Tree Component
  const renderTreeNode = (node: FileTreeNode, depth = 0) => {
    const isFolder = node.type === 'folder';
    const isOpen = openFolders[node.path] ?? false;

    return (
      <div key={node.path} style={{ paddingLeft: `${depth * 12}px` }}>
        <div 
          onClick={() => {
            if (isFolder) {
              toggleFolder(node.path);
            } else if (node.problemId) {
              const matched = problems.find(p => p.id === node.problemId);
              if (matched) onSelectProblem(matched);
            }
          }}
          className={`flex items-center space-x-2 py-1 px-2 rounded-lg hover:bg-indigo-500/20 cursor-pointer text-xs transition-colors group ${
            !isFolder && node.problemId ? 'text-cyan-300 font-mono' : 'text-slate-300'
          }`}
        >
          {isFolder ? (
            <>
              {isOpen ? (
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              )}
              <Folder className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="font-bold text-white">{node.name}</span>
            </>
          ) : (
            <>
              <FileCode className="w-4 h-4 text-indigo-400 shrink-0 ml-4" />
              <span className="font-mono text-slate-300 group-hover:text-white">{node.name}</span>
              {node.problemId && (
                <span className="text-[10px] text-slate-500 font-sans ml-auto">
                  #{node.problemId}
                </span>
              )}
            </>
          )}
        </div>

        {isFolder && isOpen && node.children && (
          <div className="space-y-0.5">
            {node.children.map(child => renderTreeNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto select-none text-slate-100 relative z-10">
      {/* Top Banner */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <GitBranch className="w-5 h-5 text-cyan-400" />
            <span>Repository Workspace</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage local path, git commit templates, folder structures & push history
          </p>
        </div>

        <button
          onClick={() => onNavigate('settings')}
          className="px-3.5 py-1.5 rounded-xl bg-slate-900/50 hover:bg-slate-800/60 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white flex items-center space-x-1.5 transition-colors backdrop-blur-md hover:border-indigo-500/40"
        >
          <Settings className="w-3.5 h-3.5 text-slate-400" />
          <span>Edit Config</span>
        </button>
      </div>

      {/* Top Card: Repository Info */}
      <div className="glass-panel rounded-2xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center space-x-2">
          <HardDrive className="w-4 h-4 text-cyan-400" />
          <span>Repository Metadata & Settings</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="glass-panel p-3.5 rounded-xl space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">GitHub Repo</span>
            <div className="font-mono font-bold text-white flex items-center justify-between">
              <span>{settings.repoName}</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400 cursor-pointer" />
            </div>
          </div>

          <div className="glass-panel p-3.5 rounded-xl space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Repository URL</span>
            <div className="font-mono text-slate-300 truncate flex items-center justify-between">
              <span className="truncate">https://github.com/{settings.repoName}</span>
              <button onClick={handleCopyPath} className="text-slate-400 hover:text-white ml-2" title="Copy URL">
                {copiedPath ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="glass-panel p-3.5 rounded-xl space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Branch & Auto-Push</span>
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-cyan-400 glow-cyan">{settings.branch}</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoPush}
                  onChange={(e) => onUpdateSettings({ autoPush: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500 border border-white/10"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Commit Message Template */}
        <div className="space-y-1.5 border-t border-white/10 pt-3">
          <label className="text-xs font-bold text-white">Commit Message Template</label>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="flex-1 glass-input rounded-xl px-3 py-2 text-xs font-mono"
            />
            <button
              onClick={() => onUpdateSettings({ commitTemplate: template })}
              className="px-4 py-2 gradient-btn text-white rounded-xl text-xs font-bold"
            >
              Save Template
            </button>
          </div>
          <p className="text-[10px] text-slate-400 font-mono">
            Variables: <code className="text-cyan-300">{`#{id}`}</code>, <code className="text-cyan-300">{`{title}`}</code>, <code className="text-cyan-300">{`[{difficulty}]`}</code>
          </p>
        </div>
      </div>

      {/* Bottom 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interactive Folder Tree Preview */}
        <div className="glass-panel rounded-2xl p-5 space-y-3 flex flex-col h-96">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 shrink-0">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <FolderOpen className="w-4 h-4 text-cyan-400" />
              <span>Repository Folder Structure</span>
            </h3>
            <span className="text-[11px] font-mono text-slate-400">
              VS Code layout
            </span>
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-950/70 border border-white/10 rounded-xl p-3">
            {renderTreeNode(fileTree)}
          </div>
        </div>

        {/* Recent Commits Stream */}
        <div className="glass-panel rounded-2xl p-5 space-y-3 flex flex-col h-96">
          <div className="flex items-center justify-between border-b border-white/10 pb-2 shrink-0">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <GitCommit className="w-4 h-4 text-indigo-400" />
              <span>Recent Synchronized Commits</span>
            </h3>
            <span className="text-[11px] font-mono text-cyan-300 bg-cyan-500/20 px-2.5 py-0.5 rounded-full font-bold border border-cyan-500/30 glow-cyan">
              {commits.length} commits
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {commits.map((commit) => (
              <div 
                key={commit.hash}
                className="p-3 bg-slate-950/70 border border-white/10 rounded-xl space-y-1 hover:border-cyan-500/50 transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-white truncate pr-2">
                    {commit.message}
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 shrink-0 font-bold border border-cyan-500/40 glow-cyan">
                    {commit.hash}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>Author: {commit.author}</span>
                  <span>{commit.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
