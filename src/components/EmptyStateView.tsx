import { RefreshCw, Sparkles, Layers, ArrowRight, Code2 } from 'lucide-react';

interface EmptyStateViewProps {
  onSimulateNewAccept: () => void;
}

export const EmptyStateView: React.FC<EmptyStateViewProps> = ({
  onSimulateNewAccept,
}) => {
  return (
    <div className="flex-1 p-6 flex flex-col items-center justify-center bg-[#07070A] select-none text-white overflow-y-auto">
      <div className="max-w-md w-full text-center space-y-6 bg-[#12121A] border border-purple-500/30 p-8 rounded-2xl shadow-2xl relative overflow-hidden">
        {/* Top Glow Decorator */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-red-500 via-purple-500 to-red-500 glow-purple" />

        {/* Hero Vector Icon Container */}
        <div className="relative mx-auto w-20 h-20 rounded-2xl bg-gradient-to-tr from-purple-950 via-[#18122B] to-red-950/80 border border-purple-500/40 flex items-center justify-center shadow-xl glow-purple">
          <Code2 className="w-10 h-10 text-purple-400" />
          <div className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-red-500 text-white shadow-md">
            <RefreshCw className="w-3.5 h-3.5 spin-sync" />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-black text-white tracking-tight">
            Waiting for Accepted Submissions
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Your LeetSync Chrome extension daemon is active on <code className="text-purple-300 font-mono">ws://localhost:9422</code>.
            Solve any problem on LeetCode to auto-sync!
          </p>
        </div>

        {/* Step Guide */}
        <div className="bg-[#07070A] border border-purple-500/30 rounded-xl p-4 text-left space-y-2.5 text-xs">
          <span className="text-[10px] uppercase font-bold text-red-400 block tracking-wider">
            Quick Onboarding Guide
          </span>

          <div className="flex items-start space-x-2.5">
            <span className="w-4 h-4 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 border border-purple-500/40">
              1
            </span>
            <span className="text-zinc-300 text-[11px]">
              Open any problem on <strong className="text-white">LeetCode.com</strong>
            </span>
          </div>

          <div className="flex items-start space-x-2.5">
            <span className="w-4 h-4 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 border border-purple-500/40">
              2
            </span>
            <span className="text-zinc-300 text-[11px]">
              Submit your code & pass all test cases (<strong className="text-purple-300">Accepted</strong>)
            </span>
          </div>

          <div className="flex items-start space-x-2.5">
            <span className="w-4 h-4 rounded-full bg-red-500/20 text-red-300 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 border border-red-500/40">
              3
            </span>
            <span className="text-zinc-300 text-[11px]">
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

          <div className="flex items-center justify-center space-x-1.5 text-[10px] text-zinc-500 font-mono pt-1">
            <Layers className="w-3 h-3 text-purple-400" />
            <span>LeetSync Desktop Core • Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};
