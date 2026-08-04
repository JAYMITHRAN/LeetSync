import React, { useState } from 'react';
import { 
  Sparkles, 
  FileText, 
  Zap, 
  Award, 
  Cpu, 
  History, 
  Send, 
  Bot
} from 'lucide-react';
import type { Problem } from '../types';

interface AIInsightsViewProps {
  problems: Problem[];
}

export const AIInsightsView: React.FC<AIInsightsViewProps> = ({ problems }) => {
  const [selectedProblemId, setSelectedProblemId] = useState<number>(problems[0]?.id || 217);
  const [activeAction, setActiveAction] = useState<string>('explanation');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  
  const selectedProblem = problems.find(p => p.id === selectedProblemId) || problems[0];

  const [promptHistory, setPromptHistory] = useState([
    {
      id: 'h-1',
      action: 'Generate Explanation',
      problemTitle: '217. Contains Duplicate',
      timestamp: '10 mins ago',
      output: 'Analysis complete: HashSet technique provides O(N) linear runtime with early return upon first collision.'
    },
    {
      id: 'h-2',
      action: 'Complexity Analysis',
      problemTitle: '42. Trapping Rain Water',
      timestamp: '2 hours ago',
      output: 'Time complexity is strictly O(N) with space complexity reduced to O(1) via Two-Pointers.'
    }
  ]);

  const [outputResult, setOutputResult] = useState<string>(selectedProblem?.aiExplanation || '');

  const handleRunAction = (actionKey: string, actionLabel: string) => {
    setActiveAction(actionKey);
    setIsGenerating(true);

    setTimeout(() => {
      setIsGenerating(false);
      let res = '';

      switch (actionKey) {
        case 'explanation':
          res = `### AI Step-by-Step Explanation for #${selectedProblem.id} ${selectedProblem.title}\n\n1. **Core Intuition**: The problem requires checking uniqueness across array values.\n2. **Strategy**: We iterate while keeping track of seen elements.\n3. **Optimal Bounds**: Time $O(N)$, Space $O(N)$.`;
          break;
        case 'readme':
          res = `# ${selectedProblem.id}. ${selectedProblem.title}\n\n## Auto-Generated README\n\n- **Difficulty**: ${selectedProblem.difficulty}\n- **Runtime**: ${selectedProblem.runtime}\n- **Memory**: ${selectedProblem.memory}\n\n### Code Solution\n\`\`\`${selectedProblem.language}\n${selectedProblem.code}\n\`\`\``;
          break;
        case 'optimize':
          res = `### Solution Optimization Analysis\n\n- **Current Time**: ${selectedProblem.timeComplexity}\n- **Current Space**: ${selectedProblem.spaceComplexity}\n\n**Verdict**: Solution is already optimal! No asymptotic performance bottleneck detected.`;
          break;
        case 'compare':
          res = `### Benchmark Comparison with Top 1% LeetCode Submissions\n\n- **Your Solution Runtime**: ${selectedProblem.runtime} (Beats ${selectedProblem.runtimePercentile}%)\n- **Memory Efficiency**: ${selectedProblem.memory} (Beats ${selectedProblem.memoryPercentile}%)\n\n**Comparison**: Your solution matches the memory layout of top C++/Python runtime submissions!`;
          break;
        case 'complexity':
          res = `### Asymptotic Complexity Breakdown\n\n- **Time Complexity**: **${selectedProblem.timeComplexity}** (Single pass iteration over inputs).\n- **Space Complexity**: **${selectedProblem.spaceComplexity}** (Auxiliary space for hash structure).`;
          break;
        default:
          res = `Executed AI analysis for ${selectedProblem.title}.`;
      }

      setOutputResult(res);

      setPromptHistory(prev => [
        {
          id: `h-${Date.now()}`,
          action: actionLabel,
          problemTitle: `${selectedProblem.id}. ${selectedProblem.title}`,
          timestamp: 'Just now',
          output: res.substring(0, 100) + '...'
        },
        ...prev
      ]);
    }, 1000);
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#0F172A] select-none">
      {/* Banner */}
      <div className="border-b border-[#1E293B] pb-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <span>AI Insights Engine</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Automated solution explanation, GitHub README generator & complexity optimizer
          </p>
        </div>

        {/* Problem Selector Dropdown */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-medium">Target Problem:</span>
          <select
            value={selectedProblemId}
            onChange={(e) => {
              const id = Number(e.target.value);
              setSelectedProblemId(id);
              const p = problems.find(item => item.id === id);
              if (p) setOutputResult(p.aiExplanation);
            }}
            className="bg-[#1E293B] border border-[#334155] text-xs text-white rounded-lg px-3 py-1.5 outline-none font-mono"
          >
            {problems.map(p => (
              <option key={p.id} value={p.id}>
                #{p.id} - {p.title} ({p.difficulty})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 5 AI Action Tools */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <button
          onClick={() => handleRunAction('explanation', 'Generate Explanation')}
          className={`p-3.5 rounded-xl border text-left space-y-2 transition-all group ${
            activeAction === 'explanation' 
              ? 'bg-purple-600/20 border-purple-500/50 shadow-lg shadow-purple-500/10' 
              : 'bg-[#1E293B] border-[#334155] hover:border-purple-500/30'
          }`}
        >
          <Sparkles className="w-5 h-5 text-purple-400" />
          <div>
            <div className="text-xs font-bold text-white group-hover:text-purple-300">Generate Explanation</div>
            <div className="text-[10px] text-slate-400">Step-by-step logic breakdown</div>
          </div>
        </button>

        <button
          onClick={() => handleRunAction('readme', 'Generate README')}
          className={`p-3.5 rounded-xl border text-left space-y-2 transition-all group ${
            activeAction === 'readme' 
              ? 'bg-blue-600/20 border-blue-500/50 shadow-lg shadow-blue-500/10' 
              : 'bg-[#1E293B] border-[#334155] hover:border-blue-500/30'
          }`}
        >
          <FileText className="w-5 h-5 text-blue-400" />
          <div>
            <div className="text-xs font-bold text-white group-hover:text-blue-300">Generate README</div>
            <div className="text-[10px] text-slate-400">GitHub formatted markdown</div>
          </div>
        </button>

        <button
          onClick={() => handleRunAction('optimize', 'Optimize Solution')}
          className={`p-3.5 rounded-xl border text-left space-y-2 transition-all group ${
            activeAction === 'optimize' 
              ? 'bg-amber-600/20 border-amber-500/50 shadow-lg shadow-amber-500/10' 
              : 'bg-[#1E293B] border-[#334155] hover:border-amber-500/30'
          }`}
        >
          <Zap className="w-5 h-5 text-amber-400" />
          <div>
            <div className="text-xs font-bold text-white group-hover:text-amber-300">Optimize Solution</div>
            <div className="text-[10px] text-slate-400">Bottleneck reduction</div>
          </div>
        </button>

        <button
          onClick={() => handleRunAction('compare', 'Compare Best Solution')}
          className={`p-3.5 rounded-xl border text-left space-y-2 transition-all group ${
            activeAction === 'compare' 
              ? 'bg-emerald-600/20 border-emerald-500/50 shadow-lg shadow-emerald-500/10' 
              : 'bg-[#1E293B] border-[#334155] hover:border-emerald-500/30'
          }`}
        >
          <Award className="w-5 h-5 text-emerald-400" />
          <div>
            <div className="text-xs font-bold text-white group-hover:text-emerald-300">Compare Best</div>
            <div className="text-[10px] text-slate-400">Benchmark against top 1%</div>
          </div>
        </button>

        <button
          onClick={() => handleRunAction('complexity', 'Complexity Analysis')}
          className={`p-3.5 rounded-xl border text-left space-y-2 transition-all group ${
            activeAction === 'complexity' 
              ? 'bg-indigo-600/20 border-indigo-500/50 shadow-lg shadow-indigo-500/10' 
              : 'bg-[#1E293B] border-[#334155] hover:border-indigo-500/30'
          }`}
        >
          <Cpu className="w-5 h-5 text-indigo-400" />
          <div>
            <div className="text-xs font-bold text-white group-hover:text-indigo-300">Complexity Analysis</div>
            <div className="text-[10px] text-slate-400">Time & Space Bounds</div>
          </div>
        </button>
      </div>

      {/* Main Content Area: AI Output Sandbox & History Side-Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Output Playground */}
        <div className="lg:col-span-2 bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md flex flex-col h-[460px]">
          <div className="flex items-center justify-between border-b border-[#334155] pb-3 shrink-0">
            <div className="flex items-center space-x-2">
              <Bot className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-bold text-white">
                AI Output for #{selectedProblem.id} {selectedProblem.title}
              </span>
            </div>
            {isGenerating && (
              <span className="text-xs font-mono text-purple-400 flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 spin-sync" />
                <span>Generating AI Insights...</span>
              </span>
            )}
          </div>

          {/* Generated Markdown / Code Box */}
          <div className="flex-1 overflow-y-auto bg-[#0F172A] border border-[#334155] rounded-lg p-4 font-mono text-xs text-purple-200">
            {isGenerating ? (
              <div className="space-y-3 pt-4">
                <div className="h-4 w-3/4 skeleton-shimmer rounded" />
                <div className="h-4 w-1/2 skeleton-shimmer rounded" />
                <div className="h-4 w-5/6 skeleton-shimmer rounded" />
              </div>
            ) : (
              <pre className="whitespace-pre-wrap leading-relaxed">{outputResult}</pre>
            )}
          </div>

          {/* Custom Prompt Input */}
          <div className="flex items-center space-x-2 shrink-0 pt-1">
            <input
              type="text"
              placeholder="Ask AI custom prompt about this code (e.g. 'Can we solve with O(1) space?')..."
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && customPrompt.trim()) {
                  handleRunAction('custom', 'Custom Prompt');
                  setCustomPrompt('');
                }
              }}
              className="flex-1 bg-[#0F172A] border border-[#334155] focus:border-purple-500 rounded-lg px-3 py-2 text-xs text-white outline-none"
            />
            <button
              onClick={() => {
                if (customPrompt.trim()) {
                  handleRunAction('custom', 'Custom Prompt');
                  setCustomPrompt('');
                }
              }}
              className="px-3 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold flex items-center space-x-1"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Ask</span>
            </button>
          </div>
        </div>

        {/* Prompt History Drawer */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-3 shadow-md flex flex-col h-[460px]">
          <div className="flex items-center justify-between border-b border-[#334155] pb-3 shrink-0">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <History className="w-4 h-4 text-slate-400" />
              <span>Prompt History</span>
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">Recent sessions</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {promptHistory.map((item) => (
              <div 
                key={item.id}
                onClick={() => setOutputResult(item.output)}
                className="p-3 bg-[#0F172A] border border-[#334155] rounded-lg space-y-1 hover:border-purple-500/50 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-purple-300">{item.action}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{item.timestamp}</span>
                </div>
                <div className="text-[11px] text-slate-300 font-mono truncate">{item.problemTitle}</div>
                <p className="text-[10px] text-slate-400 truncate">{item.output}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
