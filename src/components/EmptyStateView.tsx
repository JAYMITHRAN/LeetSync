import { RefreshCw, Sparkles, Layers, ArrowRight, Code2 } from 'lucide-react';

interface EmptyStateViewProps {
  onSimulateNewAccept: () => void;
}

export const EmptyStateView: React.FC<EmptyStateViewProps> = ({
  onSimulateNewAccept,
}) => {
  return (
    <div className="flex-1 p-6 flex flex-col items-center justify-center select-none text-slate-100 overflow-y-auto relative z-10">
      <div className="max-w-md w-full text-center space-y-6 glass-panel p-8 rounded-3xl relative overflow-hidden shadow-2xl">
        {/* Top Glow Decorator */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 glow-cyan" />

        {/* Hero Vector Icon Container */}
        <div className="relative mx-auto w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-500/20 via-indigo-600/20 to-violet-600/20 border border-cyan-500/40 flex items-center justify-center shadow-xl glow-cyan">
          <Code2 className="w-10 h-10 text-cyan-400" />
          <div className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-cyan-500 text-white shadow-md glow-cyan">
            <RefreshCw className="w-3.5 h-3.5 spin-sync" />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-black text-white tracking-tight">
            Waiting for Accepted Submissions
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Your LeetSync Chrome extension daemon is active on <code className="text-cyan-300 font-mono">ws://localhost:9422</code>.
            Solve any problem on LeetCode to auto-sync!
          </p>
        </div>

        {/* Step Guide */}
        <div className="bg-slate-950/70 border border-white/10 rounded-2xl p-4 text-left space-y-2.5 text-xs">
          <span className="text-[10px] uppercase font-bold text-cyan-400 block tracking-wider">
            Quick Onboarding Guide
          </span>

          <div className="flex items-start space-x-2.5">
            <span className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 border border-cyan-500/40 glow-cyan">
              1
            </span>
            <span className="text-slate-300 text-[11px]">
              Open any problem on <strong className="text-white">LeetCode.com</strong>
            </span>
          </div>

          <div className="flex items-start space-x-2.5">
            <span className="w-4 h-4 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 border border-indigo-500/40">
              2
            </span>
            <span className="text-slate-300 text-[11px]">
              Submit your code & pass all test cases (<strong className="text-cyan-300">Accepted</strong>)
            </span>
          </div>

          <div className="flex items-start space-x-2.5">
            <span className="w-4 h-4 rounded-full bg-violet-500/20 text-violet-300 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 border border-violet-500/40">
              3
            </span>
            <span className="text-slate-300 text-[11px]">
              LeetSync automatically pushes formatted code + AST README to GitHub!
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-2 space-y-2">
          <button
            onClick={onSimulateNewAccept}
            className="w-full py-3 px-4 rounded-xl gradient-btn text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all active:scale-95 shadow-xl"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>Simulate Accepted Submission (+1)</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center space-x-1.5 text-[10px] text-slate-400 font-mono pt-1">
            <Layers className="w-3 h-3 text-cyan-400" />
            <span>LeetSync Desktop Core • Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};
