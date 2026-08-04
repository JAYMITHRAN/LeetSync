import { useState } from 'react';
import { 
  Sparkles, 
  Bot, 
  Zap, 
  Send, 
  History, 
  CheckCircle2, 
  Code2, 
  BrainCircuit, 
  Flame, 
  Clock, 
  Copy,
  Check
} from 'lucide-react';
import type { Problem } from '../types';

interface AIInsightsViewProps {
  problems: Problem[];
  onSelectProblem: (problem: Problem) => void;
}

export const AIInsightsView: React.FC<AIInsightsViewProps> = ({
  problems,
  onSelectProblem,
}) => {
  const [selectedProblemId, setSelectedProblemId] = useState<number>(problems[0]?.id || 1);
  const [activeTool, setActiveTool] = useState<string>('explanation');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const selectedProblem = problems.find(p => p.id === selectedProblemId) || problems[0];

  const tools = [
    { id: 'explanation', label: 'Explain Code', icon: BrainCircuit, color: 'text-purple-400' },
    { id: 'readme', label: 'Generate README', icon: Code2, color: 'text-red-400' },
    { id: 'optimize', label: 'Optimize Solution', icon: Zap, color: 'text-purple-300' },
    { id: 'compare', label: 'Top 1% Comparison', icon: Flame, color: 'text-red-500' },
    { id: 'complexity', label: 'Complexity Breakdown', icon: Clock, color: 'text-purple-400' },
  ];

  const promptsHistory = [
    'Explain the space complexity tradeoff in Two Sum hash map solution.',
    'Rewrite in idiomatic C++20 using std::ranges.',
    'Generate a comprehensive GitHub README section with asymptotic proof.',
  ];

  const handleRunAI = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 1000);
  };

  const handleCopyResult = () => {
    if (selectedProblem) {
      navigator.clipboard.writeText(selectedProblem.aiExplanation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#07070A] select-none text-white">
      {/* Banner */}
      <div className="border-b border-[#261A36] pb-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <span>AI Insights & Copilot Engine</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Automated code explanations, asymptotic proofs, README generators & top 1% optimizations
          </p>
        </div>

        {/* Problem Picker */}
        <div className="flex items-center space-x-2 bg-[#12121A] border border-purple-500/30 rounded-xl px-3 py-1.5 shadow-lg">
          <span className="text-xs font-semibold text-zinc-400">Target Problem:</span>
          <select
            value={selectedProblemId}
            onChange={(e) => setSelectedProblemId(Number(e.target.value))}
            className="bg-[#07070A] border border-purple-500/30 text-xs font-bold text-purple-300 rounded-lg px-2 py-1 outline-none font-mono"
          >
            {problems.map(p => (
              <option key={p.id} value={p.id}>
                #{p.id} - {p.title} ({p.difficulty})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tools Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {tools.map(tool => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={`p-3.5 rounded-xl border flex flex-col items-center justify-center space-y-2 transition-all shadow-lg ${
                isActive
                  ? 'bg-gradient-to-b from-purple-950/80 to-[#18122B] border-purple-500/60 text-white font-bold glow-purple scale-105'
                  : 'bg-[#12121A] border-purple-500/30 text-zinc-400 hover:text-white hover:border-red-500/50'
              }`}
            >
              <Icon className={`w-5 h-5 ${tool.color}`} />
              <span className="text-xs font-bold">{tool.label}</span>
            </button>
          );
        })}
      </div>

      {/* Grid: Output Display & Sandbox Prompt */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Output Panel */}
        <div className="lg:col-span-2 bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg flex flex-col h-[460px]">
          <div className="flex items-center justify-between border-b border-purple-900/30 pb-3 shrink-0">
            <div className="flex items-center space-x-2">
              <Bot className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-white">
                Generated Analysis for #{selectedProblem?.id} {selectedProblem?.title}
              </h3>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopyResult}
                className="px-2.5 py-1 rounded bg-[#07070A] hover:bg-purple-950/50 border border-purple-500/30 text-xs text-white flex items-center space-x-1 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-purple-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={() => selectedProblem && onSelectProblem(selectedProblem)}
                className="px-2.5 py-1 rounded gradient-btn text-white text-xs font-bold"
              >
                View Code
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-[#07070A] border border-purple-500/30 rounded-xl p-4 font-mono text-xs text-purple-200 leading-relaxed relative">
            {isGenerating ? (
              <div className="h-full flex flex-col items-center justify-center space-y-3">
                <Sparkles className="w-8 h-8 text-purple-400 animate-spin" />
                <span className="text-xs font-bold text-white">Generating AI Solution Analysis...</span>
              </div>
            ) : (
              <pre className="whitespace-pre-wrap">
                {selectedProblem?.aiExplanation}
              </pre>
            )}
          </div>
        </div>

        {/* Custom Prompt & History Panel */}
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg flex flex-col justify-between h-[460px]">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2 border-b border-purple-900/30 pb-2">
              <Zap className="w-4 h-4 text-red-400" />
              <span>Interactive Copilot Prompt</span>
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400">Ask Copilot specific questions:</label>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g. Can we solve this problem using Bit Manipulation instead of Hash Sets?"
                className="w-full h-24 bg-[#07070A] border border-purple-500/30 focus:border-red-500 rounded-xl p-3 text-xs text-white outline-none resize-none font-sans"
              />
              <button
                onClick={handleRunAI}
                className="w-full py-2 rounded-xl gradient-btn text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Prompt to Copilot</span>
              </button>
            </div>

            <div className="space-y-2 border-t border-purple-900/30 pt-3">
              <span className="text-xs font-bold text-white flex items-center">
                <History className="w-3.5 h-3.5 mr-1 text-purple-400" /> Recent Prompt History
              </span>
              <div className="space-y-1.5">
                {promptsHistory.map((ph, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCustomPrompt(ph)}
                    className="p-2 bg-[#07070A] border border-purple-500/30 rounded-lg text-[11px] text-zinc-300 hover:text-white hover:border-red-500/50 cursor-pointer transition-colors"
                  >
                    "{ph}"
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-purple-950/30 border border-purple-500/30 rounded-xl p-3 text-[11px] text-purple-300 flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0" />
            <span>Integrated with Gemini 1.5 Pro AST parser.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
