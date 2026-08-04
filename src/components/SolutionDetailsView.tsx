import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { 
  ArrowLeft, 
  GitBranch, 
  ExternalLink, 
  Folder, 
  RefreshCw, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  Code2, 
  HardDrive, 
  Tag, 
  Clock, 
  Copy, 
  Check
} from 'lucide-react';
import type { Problem, Difficulty } from '../types';

interface SolutionDetailsViewProps {
  problem: Problem;
  onBack: () => void;
  onPushAgain: (problemId: number) => void;
}

export const SolutionDetailsView: React.FC<SolutionDetailsViewProps> = ({
  problem,
  onBack,
  onPushAgain,
}) => {
  const [activeTab, setActiveTab] = useState<'solution' | 'readme' | 'ai'>('solution');
  const [isPushing, setIsPushing] = useState(false);
  const [copied, setCopied] = useState(false);

  const getDifficultyBadge = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'Medium':
        return 'bg-red-500/20 text-red-300 border-red-500/40';
      case 'Hard':
        return 'bg-rose-600/30 text-rose-300 border-rose-500/60 font-bold';
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(problem.code);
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
    <div className="flex-1 flex flex-col h-full bg-[#07070A] select-none overflow-hidden text-white">
      {/* Detail Header */}
      <div className="h-12 bg-[#0C0C12] border-b border-[#261A36] px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-1 rounded-lg hover:bg-purple-950/50 text-zinc-400 hover:text-white transition-colors"
            title="Back to solutions list"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="h-4 w-px bg-purple-900/40" />
          <div className="flex items-center space-x-2">
            <span className="font-mono text-zinc-400 text-xs">#{problem.id}</span>
            <span className="font-bold text-white text-sm">{problem.title}</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getDifficultyBadge(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-zinc-400 font-mono">
            Lang: <strong className="text-purple-300 uppercase font-bold">{problem.language}</strong>
          </span>
          <button
            onClick={handleCopyCode}
            className="px-2.5 py-1 rounded bg-[#14141F] hover:bg-[#1E1E2D] border border-purple-500/30 text-xs text-white flex items-center space-x-1 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-purple-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>
      </div>

      {/* Main 3-Column Split Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Problem Information */}
        <div className="w-72 bg-[#0C0C12] border-r border-[#261A36] p-4 flex flex-col justify-between overflow-y-auto shrink-0 space-y-4">
          <div className="space-y-4">
            <div className="border-b border-[#261A36] pb-3">
              <span className="text-[10px] uppercase font-bold tracking-wider text-red-400">
                Problem Metadata
              </span>
              <h2 className="text-base font-bold text-white mt-1">
                {problem.id}. {problem.title}
              </h2>
            </div>

            {/* Tags */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-zinc-400 flex items-center">
                <Tag className="w-3 h-3 mr-1 text-purple-400" /> Topics & Tags
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {problem.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="px-2 py-0.5 rounded-md bg-[#14141F] text-zinc-300 text-[10px] border border-purple-500/30 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Performance Stats */}
            <div className="space-y-2 border-t border-[#261A36] pt-3">
              <span className="text-[11px] font-bold text-white">Submission Benchmarks</span>

              <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400 flex items-center">
                    <Clock className="w-3 h-3 mr-1 text-purple-400" /> Runtime
                  </span>
                  <span className="font-mono font-bold text-white">{problem.runtime}</span>
                </div>
                <div className="text-[10px] text-purple-400 font-bold text-right">
                  Beats {problem.runtimePercentile}% of submissions
                </div>
              </div>

              <div className="bg-[#12121A] border border-red-500/30 rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400 flex items-center">
                    <HardDrive className="w-3 h-3 mr-1 text-red-400" /> Memory
                  </span>
                  <span className="font-mono font-bold text-white">{problem.memory}</span>
                </div>
                <div className="text-[10px] text-red-400 font-bold text-right">
                  Beats {problem.memoryPercentile}% of submissions
                </div>
              </div>
            </div>

            {/* Submission Date */}
            <div className="border-t border-[#261A36] pt-3 space-y-1">
              <span className="text-[10px] text-zinc-400 block">Accepted On</span>
              <span className="text-xs font-mono text-white font-semibold">{problem.submissionTime}</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-950/40 to-red-950/30 border border-purple-500/30 rounded-xl p-3 text-xs text-purple-300">
            <div className="flex items-center space-x-1.5 font-bold mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-red-400" />
              <span>Verified Sync</span>
            </div>
            <p className="text-[11px] text-zinc-300 leading-snug">
              Captured via Chrome Extension & compiled locally with full AST validation.
            </p>
          </div>
        </div>

        {/* Center Column: Monaco Editor & Tabs */}
        <div className="flex-1 flex flex-col bg-[#07070A] overflow-hidden">
          {/* Tab Header */}
          <div className="h-10 bg-[#0C0C12] border-b border-[#261A36] flex items-center px-2 space-x-1 shrink-0">
            <button
              onClick={() => setActiveTab('solution')}
              className={`px-3 py-1.5 rounded-t-lg text-xs font-bold flex items-center space-x-2 border-t border-x transition-colors ${
                activeTab === 'solution'
                  ? 'bg-[#07070A] border-purple-500/40 text-purple-400'
                  : 'bg-transparent border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 text-purple-400" />
              <span>Solution.{problem.language === 'python' ? 'py' : problem.language === 'cpp' ? 'cpp' : 'ts'}</span>
            </button>

            <button
              onClick={() => setActiveTab('readme')}
              className={`px-3 py-1.5 rounded-t-lg text-xs font-bold flex items-center space-x-2 border-t border-x transition-colors ${
                activeTab === 'readme'
                  ? 'bg-[#07070A] border-red-500/40 text-red-400'
                  : 'bg-transparent border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-red-400" />
              <span>README.md</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`px-3 py-1.5 rounded-t-lg text-xs font-bold flex items-center space-x-2 border-t border-x transition-colors ${
                activeTab === 'ai'
                  ? 'bg-[#07070A] border-purple-500/40 text-purple-300'
                  : 'bg-transparent border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>AI Explanation</span>
            </button>
          </div>

          {/* Tab Content Container */}
          <div className="flex-1 overflow-hidden relative">
            {activeTab === 'solution' && (
              <Editor
                height="100%"
                theme="vs-dark"
                language={problem.language === 'python' ? 'python' : problem.language === 'cpp' ? 'cpp' : 'typescript'}
                value={problem.code}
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
              <div className="h-full p-6 overflow-y-auto font-sans space-y-4 text-zinc-200 text-sm leading-relaxed max-w-3xl">
                <div className="bg-[#12121A] border border-purple-500/30 p-6 rounded-2xl shadow-xl space-y-4">
                  <pre className="whitespace-pre-wrap font-mono text-xs text-zinc-300 bg-[#07070A] p-4 rounded-xl border border-purple-900/40 overflow-x-auto">
                    {problem.readmeContent}
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="h-full p-6 overflow-y-auto space-y-4 max-w-3xl">
                <div className="bg-[#12121A] border border-purple-500/40 p-6 rounded-2xl shadow-xl space-y-4">
                  <div className="flex items-center space-x-2 text-purple-400 border-b border-purple-900/40 pb-3">
                    <Sparkles className="w-5 h-5" />
                    <h3 className="font-bold text-sm">Deep AI Code Explanation & Insight</h3>
                  </div>
                  <div className="text-zinc-200 text-xs leading-relaxed space-y-3 font-sans">
                    <pre className="whitespace-pre-wrap font-mono text-xs text-purple-200 bg-[#07070A] p-4 rounded-xl border border-purple-900/40">
                      {problem.aiExplanation}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Statistics & Git Actions */}
        <div className="w-72 bg-[#0C0C12] border-l border-[#261A36] p-4 flex flex-col justify-between shrink-0 space-y-4">
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-wider text-purple-400 block border-b border-[#261A36] pb-2">
              Asymptotic Analysis
            </span>

            {/* Time & Space Complexity */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#12121A] border border-purple-500/30 p-3 rounded-xl text-center space-y-1">
                <span className="text-[10px] text-zinc-400 uppercase font-bold">Time</span>
                <div className="text-sm font-black font-mono text-purple-400">
                  {problem.timeComplexity}
                </div>
              </div>

              <div className="bg-[#12121A] border border-red-500/30 p-3 rounded-xl text-center space-y-1">
                <span className="text-[10px] text-zinc-400 uppercase font-bold">Space</span>
                <div className="text-sm font-black font-mono text-red-400">
                  {problem.spaceComplexity}
                </div>
              </div>
            </div>

            {/* Git History Box */}
            <div className="border-t border-[#261A36] pt-3 space-y-2">
              <span className="text-[11px] font-bold text-white flex items-center">
                <GitBranch className="w-3.5 h-3.5 mr-1 text-purple-400" /> Git Commit Log
              </span>

              <div className="bg-[#12121A] border border-purple-500/30 p-3 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold border border-purple-500/40">
                    {problem.gitCommitHash || 'a7b8c9d'}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-mono font-semibold">main</span>
                </div>
                <p className="text-xs text-white font-mono leading-tight font-semibold">
                  feat(leetcode): solve #{problem.id} {problem.title}
                </p>
                <div className="text-[10px] text-zinc-400 text-right font-mono">
                  {problem.submissionTime}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-4 border-t border-[#261A36]">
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
              className="w-full py-2 px-3 rounded-xl bg-[#14141F] hover:bg-[#1E1E2D] border border-purple-500/30 text-white font-semibold text-xs flex items-center justify-center space-x-2 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-red-400" />
              <span>Open GitHub</span>
            </button>

            <button
              onClick={() => alert(`Opening Local Directory: C:\\Users\\alex\\dev\\leetcode-solutions\\${problem.language}\\${problem.id}`)}
              className="w-full py-2 px-3 rounded-xl bg-[#14141F] hover:bg-[#1E1E2D] border border-purple-500/30 text-white font-semibold text-xs flex items-center justify-center space-x-2 transition-colors"
            >
              <Folder className="w-3.5 h-3.5 text-purple-400" />
              <span>Open Local Folder</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
