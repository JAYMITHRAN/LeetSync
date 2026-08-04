import React, { useState } from 'react';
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
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Hard':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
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
    <div className="flex-1 flex flex-col h-full bg-[#0F172A] select-none overflow-hidden">
      {/* Detail Header */}
      <div className="h-12 bg-[#111827] border-b border-[#1E293B] px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            title="Back to solutions list"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="h-4 w-px bg-slate-700" />
          <div className="flex items-center space-x-2">
            <span className="font-mono text-slate-400 text-xs">#{problem.id}</span>
            <span className="font-bold text-white text-sm">{problem.title}</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${getDifficultyBadge(problem.difficulty)}`}>
              {problem.difficulty}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-mono">
            Lang: <strong className="text-slate-200 uppercase">{problem.language}</strong>
          </span>
          <button
            onClick={handleCopyCode}
            className="px-2.5 py-1 rounded bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-xs text-slate-200 flex items-center space-x-1 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>
      </div>

      {/* Main 3-Column Split Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Problem Information */}
        <div className="w-72 bg-[#111827]/70 border-r border-[#1E293B] p-4 flex flex-col justify-between overflow-y-auto shrink-0 space-y-4">
          <div className="space-y-4">
            <div className="border-b border-[#1E293B] pb-3">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                Problem Metadata
              </span>
              <h2 className="text-base font-bold text-white mt-1">
                {problem.id}. {problem.title}
              </h2>
            </div>

            {/* Tags */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-400 flex items-center">
                <Tag className="w-3 h-3 mr-1 text-blue-400" /> Topics & Tags
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {problem.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="px-2 py-0.5 rounded-md bg-[#1E293B] text-slate-300 text-[10px] border border-[#334155]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Performance Stats */}
            <div className="space-y-2 border-t border-[#1E293B] pt-3">
              <span className="text-[11px] font-semibold text-slate-400">Submission Benchmarks</span>

              <div className="bg-[#1E293B]/80 border border-[#334155] rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center">
                    <Clock className="w-3 h-3 mr-1 text-emerald-400" /> Runtime
                  </span>
                  <span className="font-mono font-bold text-white">{problem.runtime}</span>
                </div>
                <div className="text-[10px] text-emerald-400 font-semibold text-right">
                  Beats {problem.runtimePercentile}% of submissions
                </div>
              </div>

              <div className="bg-[#1E293B]/80 border border-[#334155] rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center">
                    <HardDrive className="w-3 h-3 mr-1 text-blue-400" /> Memory
                  </span>
                  <span className="font-mono font-bold text-white">{problem.memory}</span>
                </div>
                <div className="text-[10px] text-blue-400 font-semibold text-right">
                  Beats {problem.memoryPercentile}% of submissions
                </div>
              </div>
            </div>

            {/* Submission Date */}
            <div className="border-t border-[#1E293B] pt-3 space-y-1">
              <span className="text-[10px] text-slate-400 block">Accepted On</span>
              <span className="text-xs font-mono text-slate-200">{problem.submissionTime}</span>
            </div>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 text-xs text-blue-300">
            <div className="flex items-center space-x-1.5 font-bold mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Verified Sync</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Captured via Chrome Extension & compiled locally with full AST validation.
            </p>
          </div>
        </div>

        {/* Center Column: Monaco Editor & Tabs */}
        <div className="flex-1 flex flex-col bg-[#0F172A] overflow-hidden">
          {/* Tab Header */}
          <div className="h-10 bg-[#111827] border-b border-[#1E293B] flex items-center px-2 space-x-1 shrink-0">
            <button
              onClick={() => setActiveTab('solution')}
              className={`px-3 py-1.5 rounded-t-lg text-xs font-medium flex items-center space-x-2 border-t border-x transition-colors ${
                activeTab === 'solution'
                  ? 'bg-[#0F172A] border-[#334155] text-blue-400 font-semibold'
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Solution.{problem.language === 'python' ? 'py' : problem.language === 'cpp' ? 'cpp' : 'ts'}</span>
            </button>

            <button
              onClick={() => setActiveTab('readme')}
              className={`px-3 py-1.5 rounded-t-lg text-xs font-medium flex items-center space-x-2 border-t border-x transition-colors ${
                activeTab === 'readme'
                  ? 'bg-[#0F172A] border-[#334155] text-blue-400 font-semibold'
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>README.md</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`px-3 py-1.5 rounded-t-lg text-xs font-medium flex items-center space-x-2 border-t border-x transition-colors ${
                activeTab === 'ai'
                  ? 'bg-[#0F172A] border-[#334155] text-purple-400 font-semibold'
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200'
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
              <div className="h-full p-6 overflow-y-auto font-sans space-y-4 text-slate-200 text-sm leading-relaxed max-w-3xl">
                <div className="bg-[#1E293B] border border-[#334155] p-6 rounded-2xl shadow-xl space-y-4">
                  <pre className="whitespace-pre-wrap font-mono text-xs text-slate-300 bg-[#0F172A] p-4 rounded-xl border border-[#334155] overflow-x-auto">
                    {problem.readmeContent}
                  </pre>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="h-full p-6 overflow-y-auto space-y-4 max-w-3xl">
                <div className="bg-gradient-to-b from-[#1E293B] to-[#111827] border border-purple-500/30 p-6 rounded-2xl shadow-xl space-y-4">
                  <div className="flex items-center space-x-2 text-purple-400 border-b border-purple-500/20 pb-3">
                    <Sparkles className="w-5 h-5" />
                    <h3 className="font-bold text-sm">Deep AI Code Explanation & Insight</h3>
                  </div>
                  <div className="text-slate-200 text-xs leading-relaxed space-y-3 font-sans">
                    <pre className="whitespace-pre-wrap font-mono text-xs text-purple-200 bg-[#0F172A]/80 p-4 rounded-xl border border-purple-500/20">
                      {problem.aiExplanation}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Statistics & Git Actions */}
        <div className="w-72 bg-[#111827]/70 border-l border-[#1E293B] p-4 flex flex-col justify-between shrink-0 space-y-4">
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block border-b border-[#1E293B] pb-2">
              Asymptotic Analysis
            </span>

            {/* Time & Space Complexity */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#1E293B] border border-[#334155] p-3 rounded-xl text-center space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Time</span>
                <div className="text-sm font-bold font-mono text-emerald-400">
                  {problem.timeComplexity}
                </div>
              </div>

              <div className="bg-[#1E293B] border border-[#334155] p-3 rounded-xl text-center space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Space</span>
                <div className="text-sm font-bold font-mono text-blue-400">
                  {problem.spaceComplexity}
                </div>
              </div>
            </div>

            {/* Git History Box */}
            <div className="border-t border-[#1E293B] pt-3 space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 flex items-center">
                <GitBranch className="w-3.5 h-3.5 mr-1 text-purple-400" /> Git Commit Log
              </span>

              <div className="bg-[#1E293B] border border-[#334155] p-3 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                    {problem.gitCommitHash || 'a7b8c9d'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">main</span>
                </div>
                <p className="text-xs text-slate-200 font-mono leading-tight">
                  feat(leetcode): solve #{problem.id} {problem.title}
                </p>
                <div className="text-[10px] text-slate-400 text-right">
                  {problem.submissionTime}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-4 border-t border-[#1E293B]">
            <button
              onClick={handlePushAgainClick}
              disabled={isPushing}
              className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-semibold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isPushing ? 'spin-sync' : ''}`} />
              <span>{isPushing ? 'Pushing to GitHub...' : 'Push Again'}</span>
            </button>

            <button
              onClick={() => alert(`Opening GitHub Repo: https://github.com/alexdev/leetcode-solutions/tree/main/${problem.language}/${problem.id}`)}
              className="w-full py-2 px-3 rounded-xl bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-slate-200 hover:text-white font-medium text-xs flex items-center justify-center space-x-2 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              <span>Open GitHub</span>
            </button>

            <button
              onClick={() => alert(`Opening Local Directory: C:\\Users\\alex\\dev\\leetcode-solutions\\${problem.language}\\${problem.id}`)}
              className="w-full py-2 px-3 rounded-xl bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-slate-200 hover:text-white font-medium text-xs flex items-center justify-center space-x-2 transition-colors"
            >
              <Folder className="w-3.5 h-3.5 text-slate-400" />
              <span>Open Local Folder</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
