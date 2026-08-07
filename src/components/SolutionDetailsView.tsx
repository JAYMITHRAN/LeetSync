import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { 
  ArrowLeft, 
  GitBranch, 
  ExternalLink, 
  Folder, 
  RefreshCw, 
  FileText, 
  Code2, 
  Tag, 
  Copy, 
  Check,
  Trash2
} from 'lucide-react';
import type { Problem, Difficulty } from '../types';
import { getLanguageExtension, cleanCodeString, formatLanguageName } from '../services/github';

interface SolutionDetailsViewProps {
  problem: Problem;
  onBack: () => void;
  onPushAgain: (problemId: number) => void;
  onDeleteProblem?: (problemId: number) => void;
}

export const SolutionDetailsView: React.FC<SolutionDetailsViewProps> = ({
  problem,
  onBack,
  onPushAgain,
  onDeleteProblem,
}) => {
  const [activeTab, setActiveTab] = useState<'solution' | 'readme'>('solution');
  const [isPushing, setIsPushing] = useState(false);
  const [copied, setCopied] = useState(false);

  const cleanCode = cleanCodeString(problem.code);
  const ext = getLanguageExtension(problem.language);
  const displayName = formatLanguageName(problem.language);
  const monacoLang = ext === 'py' ? 'python' : ext === 'cpp' ? 'cpp' : ext === 'java' ? 'java' : ext === 'js' ? 'javascript' : ext === 'ts' ? 'typescript' : ext === 'go' ? 'go' : ext === 'rs' ? 'rust' : ext === 'sql' ? 'sql' : 'python';

  const getDifficultyBadge = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 glow-emerald';
      case 'Medium':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Hard':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold glow-rose';
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(cleanCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePushAgainClick = () => {
    setIsPushing(true);
    setTimeout(() => {
      setIsPushing(false);
      onPushAgain(problem.id);
    }, 1200);
  };

  return (
    <div className="flex-1 flex flex-col h-full select-none overflow-hidden text-slate-100 relative z-10">
      {/* Detail Header */}
      <div className="h-12 glass-nav px-4 flex items-center justify-between shrink-0 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-xl bg-slate-900/50 hover:bg-slate-800/60 border border-white/10 text-slate-400 hover:text-white transition-colors"
            title="Back to solutions list"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center space-x-2">
            <span className="font-mono text-slate-400 text-xs">#{problem.id}</span>
            <span className="font-bold text-white text-sm">{problem.title}</span>
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getDifficultyBadge(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-xs text-slate-400 font-mono">
            Lang: <strong className="text-cyan-300 uppercase font-bold">{displayName}</strong>
          </span>
          <button
            onClick={handleCopyCode}
            className="px-3 py-1 rounded-xl bg-slate-900/50 hover:bg-slate-800/60 border border-white/10 text-xs text-white flex items-center space-x-1.5 transition-colors backdrop-blur-md"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>
          {onDeleteProblem && (
            <button
              onClick={() => {
                if (confirm(`Remove solution #${problem.id} (${problem.title}) from workspace?`)) {
                  onDeleteProblem(problem.id);
                  onBack();
                }
              }}
              className="px-3 py-1 rounded-xl bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/30 text-xs text-rose-300 flex items-center space-x-1.5 transition-colors backdrop-blur-md"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          )}
        </div>
      </div>

      {/* Main 3-Column Split Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Problem Information */}
        <div className="w-72 glass-sidebar p-4 flex flex-col justify-between overflow-y-auto shrink-0 space-y-4">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 block mb-1">
                Problem Metadata
              </span>
              <h2 className="text-base font-black text-white">{problem.title}</h2>
              <p className="text-xs text-slate-400 font-mono mt-0.5">LeetCode #{problem.id}</p>
            </div>

            {/* Tags */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center">
                <Tag className="w-3 h-3 mr-1 text-cyan-400" /> Categories
              </span>
              <div className="flex flex-wrap gap-1">
                {problem.tags.map((tag) => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Performance Stats */}
            <div className="glass-panel p-3 rounded-xl space-y-2">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Performance Benchmark</span>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Runtime</span>
                <span className="font-mono font-bold text-emerald-400">{problem.runtime} ({problem.runtimePercentile}%)</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Memory</span>
                <span className="font-mono font-bold text-cyan-400">{problem.memory} ({problem.memoryPercentile}%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: Code Editor & Markdown README */}
        <div className="flex-1 flex flex-col overflow-hidden bg-slate-950/40">
          {/* Editor Header Tabs */}
          <div className="h-10 glass-nav px-4 flex items-center space-x-2 shrink-0 border-b border-white/10 pt-1">
            <button
              onClick={() => setActiveTab('solution')}
              className={`px-3 py-1.5 rounded-t-xl text-xs font-bold flex items-center space-x-2 border-t border-x transition-colors ${
                activeTab === 'solution'
                  ? 'bg-slate-900/80 border-cyan-500/40 text-cyan-300'
                  : 'bg-transparent border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Solution.{ext}</span>
            </button>

            <button
              onClick={() => setActiveTab('readme')}
              className={`px-3 py-1.5 rounded-t-xl text-xs font-bold flex items-center space-x-2 border-t border-x transition-colors ${
                activeTab === 'readme'
                  ? 'bg-slate-900/80 border-indigo-500/40 text-indigo-300'
                  : 'bg-transparent border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-indigo-400" />
              <span>README.md</span>
            </button>
          </div>

          {/* Tab Content Container */}
          <div className="flex-1 overflow-hidden relative">
            {activeTab === 'solution' && (
              <Editor
                height="100%"
                theme="vs-dark"
                language={monacoLang}
                value={cleanCode}
                options={{
                  readOnly: true,
                  minimap: { enabled: false },
                  fontSize: 13,
                  fontFamily: 'JetBrains Mono, monospace',
                  scrollBeyondLastLine: false,
                  smoothScrolling: true,
                  renderLineHighlight: 'all',
                  padding: { top: 12 },
                }}
              />
            )}

            {activeTab === 'readme' && (
              <div className="h-full p-6 overflow-y-auto font-sans space-y-4 text-slate-200 text-sm leading-relaxed max-w-3xl">
                <div className="glass-panel p-6 rounded-2xl shadow-xl space-y-4">
                  <pre className="whitespace-pre-wrap font-mono text-xs text-slate-200 bg-slate-950/80 p-4 rounded-xl border border-white/10 overflow-x-auto">
                    {problem.readmeContent}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Statistics & Git Actions */}
        <div className="w-72 glass-sidebar p-4 flex flex-col justify-between shrink-0 space-y-4">
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-400 block border-b border-white/10 pb-2">
              Asymptotic Analysis
            </span>

            {/* Time & Space Complexity */}
            <div className="grid grid-cols-2 gap-2">
              <div className="glass-panel p-3 rounded-xl text-center space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Time</span>
                <div className="text-sm font-black font-mono text-cyan-400 glow-cyan">
                  {problem.timeComplexity}
                </div>
              </div>

              <div className="glass-panel p-3 rounded-xl text-center space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Space</span>
                <div className="text-sm font-black font-mono text-indigo-400 glow-indigo">
                  {problem.spaceComplexity}
                </div>
              </div>
            </div>

            {/* Git History Box */}
            <div className="border-t border-white/10 pt-3 space-y-2">
              <span className="text-[11px] font-bold text-white flex items-center">
                <GitBranch className="w-3.5 h-3.5 mr-1 text-cyan-400" /> Git Commit Log
              </span>

              <div className="glass-panel p-3 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40 glow-cyan">
                    {problem.gitCommitHash || 'a7b8c9d'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono font-semibold">main</span>
                </div>
                <p className="text-xs text-white font-mono leading-tight font-semibold">
                  feat(leetcode): solve #{problem.id} {problem.title}
                </p>
                <div className="text-[10px] text-slate-400 text-right font-mono">
                  {problem.submissionTime}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-4 border-t border-white/10">
            <button
              onClick={handlePushAgainClick}
              disabled={isPushing}
              className="w-full py-2.5 px-3 rounded-xl gradient-btn text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all active:scale-95"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isPushing ? 'spin-sync' : ''}`} />
              <span>{isPushing ? 'Pushing to GitHub...' : 'Push Again'}</span>
            </button>

            <button
              onClick={() => alert(`Opening GitHub Repo: https://github.com/alexdev/leetcode-solutions/tree/main/${problem.language}/${problem.id}`)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900/50 hover:bg-slate-800/60 border border-white/10 text-white font-semibold text-xs flex items-center justify-center space-x-2 transition-colors backdrop-blur-md"
            >
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              <span>Open GitHub</span>
            </button>

            <button
              onClick={() => alert(`Opening Local Directory: C:\\Users\\alex\\dev\\leetcode-solutions\\${problem.language}\\${problem.id}`)}
              className="w-full py-2 px-3 rounded-xl bg-slate-900/50 hover:bg-slate-800/60 border border-white/10 text-white font-semibold text-xs flex items-center justify-center space-x-2 transition-colors backdrop-blur-md"
            >
              <Folder className="w-3.5 h-3.5 text-indigo-400" />
              <span>Open Local Folder</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
