import React from 'react';
import { 
  BarChart3, 
  Flame, 
  PieChart, 
  Calendar, 
  Globe,
  TrendingUp
} from 'lucide-react';
import type { Problem } from '../types';

interface StatisticsViewProps {
  problems: Problem[];
}

export const StatisticsView: React.FC<StatisticsViewProps> = ({ problems: _problems }) => {
  const totalProblems = 312;
  const easyCount = 140;
  const mediumCount = 132;
  const hardCount = 40;
  const longestStreak = 48;
  const languagesCount = 5;

  const monthlyActivity = [
    { month: 'Jan', count: 24 },
    { month: 'Feb', count: 32 },
    { month: 'Mar', count: 28 },
    { month: 'Apr', count: 45 },
    { month: 'May', count: 38 },
    { month: 'Jun', count: 52 },
    { month: 'Jul', count: 41 },
    { month: 'Aug', count: 52 },
  ];

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#0F172A] select-none">
      {/* Banner */}
      <div className="border-b border-[#1E293B] pb-4">
        <h1 className="text-xl font-bold text-white flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-blue-400" />
          <span>Analytics & Statistics</span>
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Comprehensive historical metrics, streak breakdown & platform performance
        </p>
      </div>

      {/* 6 Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-semibold text-slate-400">Total Solved</span>
          <div className="text-2xl font-bold text-white font-mono">{totalProblems}</div>
          <span className="text-[10px] text-emerald-400 flex items-center">
            <TrendingUp className="w-3 h-3 mr-0.5" /> +14 this month
          </span>
        </div>

        <div className="bg-[#1E293B] border border-emerald-500/30 rounded-xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-semibold text-emerald-400">Easy</span>
          <div className="text-2xl font-bold text-emerald-400 font-mono">{easyCount}</div>
          <span className="text-[10px] text-slate-400">45% of total</span>
        </div>

        <div className="bg-[#1E293B] border border-amber-500/30 rounded-xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-semibold text-amber-400">Medium</span>
          <div className="text-2xl font-bold text-amber-400 font-mono">{mediumCount}</div>
          <span className="text-[10px] text-slate-400">42% of total</span>
        </div>

        <div className="bg-[#1E293B] border border-red-500/30 rounded-xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-semibold text-red-400">Hard</span>
          <div className="text-2xl font-bold text-red-400 font-mono">{hardCount}</div>
          <span className="text-[10px] text-slate-400">13% of total</span>
        </div>

        <div className="bg-[#1E293B] border border-purple-500/30 rounded-xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-semibold text-purple-300">Longest Streak</span>
          <div className="text-2xl font-bold text-purple-300 font-mono flex items-center">
            {longestStreak} <Flame className="w-4 h-4 ml-1 text-amber-400 inline" />
          </div>
          <span className="text-[10px] text-slate-400">Days consecutive</span>
        </div>

        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-semibold text-slate-400">Languages</span>
          <div className="text-2xl font-bold text-white font-mono">{languagesCount}</div>
          <span className="text-[10px] text-slate-400">Python, C++, TS, Java, Rust</span>
        </div>
      </div>

      {/* Full Year GitHub Contribution Heatmap */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-3 shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Full Year GitHub Solution Heatmap</span>
            </h3>
            <p className="text-[11px] text-slate-400">52-week activity calendar automatically pushed by LeetSync</p>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            312 Solutions Pushed
          </span>
        </div>

        {/* Heatmap Grid */}
        <div className="overflow-x-auto pt-2">
          <div className="grid grid-rows-7 grid-flow-col gap-1 min-w-[700px]">
            {Array.from({ length: 364 }).map((_, i) => {
              const heat = (i % 5 === 0 || i % 13 === 0) ? (i % 4) + 1 : (i % 3 === 0 ? 1 : 0);
              const heatClasses = [
                'bg-slate-800',
                'bg-emerald-950 border border-emerald-800',
                'bg-emerald-800',
                'bg-emerald-600',
                'bg-emerald-400 shadow-sm shadow-emerald-400/50'
              ];
              return (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-sm ${heatClasses[heat]} transition-transform hover:scale-150 cursor-pointer`}
                  title={`Day ${i + 1}: ${heat * 3} submissions`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid: Monthly Bar Chart & Difficulty Donut & Platform Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Activity */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-blue-400" />
            <span>Monthly Activity Trend</span>
          </h3>

          <div className="h-44 flex items-end justify-between px-2 space-x-2 pt-2">
            {monthlyActivity.map((item) => {
              const heightPct = (item.count / 60) * 100;
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.count}
                  </div>
                  <div className="w-full bg-slate-800 rounded-t h-32 flex items-end overflow-hidden p-0.5">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full bg-blue-500 rounded-t group-hover:bg-blue-400 transition-all"
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Difficulty Distribution Donut / Progress */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <PieChart className="w-4 h-4 text-amber-400" />
            <span>Difficulty Breakdown</span>
          </h3>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-emerald-400">Easy (140)</span>
                <span className="text-slate-400">45%</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[45%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-amber-400">Medium (132)</span>
                <span className="text-slate-400">42%</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full w-[42%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-red-400">Hard (40)</span>
                <span className="text-slate-400">13%</span>
              </div>
              <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-red-500 h-full w-[13%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Platform Usage */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Globe className="w-4 h-4 text-purple-400" />
            <span>Platform Integration Usage</span>
          </h3>

          <div className="space-y-3 pt-2 text-xs">
            <div className="bg-[#0F172A] p-3 rounded-lg border border-[#334155] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="font-bold text-white">LeetCode.com</span>
              </div>
              <span className="font-mono text-emerald-400 font-bold">Primary (95%)</span>
            </div>

            <div className="bg-[#0F172A] p-3 rounded-lg border border-[#334155] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span className="font-bold text-white">NeetCode.io</span>
              </div>
              <span className="font-mono text-slate-400">Supported (4%)</span>
            </div>

            <div className="bg-[#0F172A] p-3 rounded-lg border border-[#334155] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                <span className="font-bold text-white">HackerRank</span>
              </div>
              <span className="font-mono text-slate-400">Beta (1%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
