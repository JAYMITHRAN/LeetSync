import React from 'react';
import { Globe, Sparkles, ArrowRight, ShieldCheck, GitBranch } from 'lucide-react';
import type { ActiveTab } from '../types';

interface EmptyStateViewProps {
  onNavigate: (tab: ActiveTab) => void;
  onSimulateSolve: () => void;
}

export const EmptyStateView: React.FC<EmptyStateViewProps> = ({ onNavigate, onSimulateSolve }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[#0F172A] text-center select-none overflow-y-auto">
      <div className="max-w-md w-full space-y-6">
        {/* Modern Custom Vector Illustration */}
        <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
          <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-2xl animate-pulse" />
          <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-b from-[#1E293B] to-[#111827] border border-[#334155] flex items-center justify-center shadow-2xl">
            <div className="relative">
              <GitBranch className="w-10 h-10 text-slate-400" />
              <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-1 border-2 border-[#1E293B]">
                <Globe className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Text Details */}
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-white tracking-tight">
            No accepted solutions yet.
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Connect your browser extension or submit solutions on LeetCode. LeetSync will automatically detect accepted code and push to your GitHub repository.
          </p>
        </div>

        {/* Features Checklist */}
        <div className="bg-[#1E293B]/60 border border-[#334155] rounded-xl p-4 text-left space-y-2.5">
          <div className="flex items-center space-x-2.5 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Automatic detection on LeetCode submission success</span>
          </div>
          <div className="flex items-center space-x-2.5 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Generates GitHub-ready Markdown READMEs instantly</span>
          </div>
          <div className="flex items-center space-x-2.5 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Auto-computes asymptotic time & space complexities</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col space-y-2.5 pt-2">
          <button
            onClick={() => onNavigate('settings')}
            className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/20 transition-all active:scale-95"
          >
            <Globe className="w-4 h-4" />
            <span>Connect Browser Extension</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </button>

          <button
            onClick={onSimulateSolve}
            className="w-full py-2 px-4 rounded-xl bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-slate-300 hover:text-white font-medium text-xs flex items-center justify-center space-x-2 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Simulate Receiving Solution (Demo)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
