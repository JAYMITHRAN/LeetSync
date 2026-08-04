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
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#07070A] select-none text-white">
      {/* Banner */}
      <div className="border-b border-[#261A36] pb-4">
        <h1 className="text-xl font-black text-white flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-purple-400" />
          <span>Analytics & Statistics</span>
        </h1>
        <p className="text-xs text-zinc-400 mt-0.5">
          Comprehensive historical metrics, streak breakdown & platform performance
        </p>
      </div>

      {/* 6 Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-4 space-y-1 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-zinc-400">Total Solved</span>
          <div className="text-2xl font-black text-white font-mono">{totalProblems}</div>
          <span className="text-[10px] text-purple-400 flex items-center font-bold">
            <TrendingUp className="w-3 h-3 mr-0.5" /> +14 this month
          </span>
        </div>

        <div className="bg-[#12121A] border border-purple-500/40 rounded-xl p-4 space-y-1 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-purple-300">Easy</span>
          <div className="text-2xl font-black text-purple-300 font-mono">{easyCount}</div>
          <span className="text-[10px] text-zinc-400">45% of total</span>
        </div>

        <div className="bg-[#12121A] border border-red-500/40 rounded-xl p-4 space-y-1 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-red-400">Medium</span>
          <div className="text-2xl font-black text-red-400 font-mono">{mediumCount}</div>
          <span className="text-[10px] text-zinc-400">42% of total</span>
        </div>

        <div className="bg-[#12121A] border border-rose-600/50 rounded-xl p-4 space-y-1 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-rose-400">Hard</span>
          <div className="text-2xl font-black text-rose-400 font-mono">{hardCount}</div>
          <span className="text-[10px] text-zinc-400">13% of total</span>
        </div>

        <div className="bg-[#12121A] border border-red-500/40 rounded-xl p-4 space-y-1 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-red-300">Longest Streak</span>
          <div className="text-2xl font-black text-red-400 font-mono flex items-center">
            {longestStreak} <Flame className="w-4 h-4 ml-1 text-red-500 inline animate-pulse" />
          </div>
          <span className="text-[10px] text-zinc-400">Days consecutive</span>
        </div>

        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-4 space-y-1 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-zinc-400">Languages</span>
          <div className="text-2xl font-black text-white font-mono">{languagesCount}</div>
          <span className="text-[10px] text-zinc-400">Python, C++, TS, Java, Rust</span>
        </div>
      </div>

      {/* Full Year GitHub Contribution Heatmap */}
      <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-3 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-purple-400" />
              <span>Full Year GitHub Solution Heatmap</span>
            </h3>
            <p className="text-[11px] text-zinc-400">52-week activity calendar automatically pushed by LeetSync</p>
          </div>
          <span className="text-xs font-mono font-bold text-red-400 bg-red-500/20 px-2 py-0.5 rounded border border-red-500/40">
            312 Solutions Pushed
          </span>
        </div>

        {/* Heatmap Grid */}
        <div className="overflow-x-auto pt-2">
          <div className="grid grid-rows-7 grid-flow-col gap-1 min-w-[700px]">
            {Array.from({ length: 364 }).map((_, i) => {
              const heat = (i % 5 === 0 || i % 13 === 0) ? (i % 4) + 1 : (i % 3 === 0 ? 1 : 0);
              const heatClasses = [
                'bg-[#07070A]',
                'bg-purple-950 border border-purple-800',
                'bg-purple-800',
                'bg-red-700',
                'bg-red-500 glow-red'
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
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-purple-400" />
            <span>Monthly Activity Trend</span>
          </h3>

          <div className="h-44 flex items-end justify-between px-2 space-x-2 pt-2">
            {monthlyActivity.map((item) => {
              const heightPct = (item.count / 60) * 100;
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="text-[10px] font-mono text-purple-300 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    {item.count}
                  </div>
                  <div className="w-full bg-[#07070A] rounded-t h-32 flex items-end overflow-hidden p-0.5">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full bg-gradient-to-t from-red-600 to-purple-500 rounded-t group-hover:from-red-500 group-hover:to-purple-400 transition-all"
                    />
                  </div>
                  <span className="text-[10px] text-zinc-400 font-mono">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Difficulty Distribution Donut / Progress */}
        <div className="bg-[#12121A] border border-red-500/30 rounded-xl p-5 space-y-4 shadow-lg">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <PieChart className="w-4 h-4 text-red-400" />
            <span>Difficulty Breakdown</span>
          </h3>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-purple-300">Easy (140)</span>
                <span className="text-zinc-400">45%</span>
              </div>
              <div className="w-full bg-[#07070A] h-2.5 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full w-[45%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-red-400">Medium (132)</span>
                <span className="text-zinc-400">42%</span>
              </div>
              <div className="w-full bg-[#07070A] h-2.5 rounded-full overflow-hidden">
                <div className="bg-red-500 h-full w-[42%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-rose-400">Hard (40)</span>
                <span className="text-zinc-400">13%</span>
              </div>
              <div className="w-full bg-[#07070A] h-2.5 rounded-full overflow-hidden">
                <div className="bg-rose-600 h-full w-[13%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Platform Usage */}
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Globe className="w-4 h-4 text-purple-400" />
            <span>Platform Integration Usage</span>
          </h3>

          <div className="space-y-3 pt-2 text-xs">
            <div className="bg-[#07070A] p-3 rounded-lg border border-purple-500/30 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 glow-red" />
                <span className="font-bold text-white">LeetCode.com</span>
              </div>
              <span className="font-mono text-purple-300 font-bold">Primary (95%)</span>
            </div>

            <div className="bg-[#07070A] p-3 rounded-lg border border-purple-500/30 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                <span className="font-bold text-white">NeetCode.io</span>
              </div>
              <span className="font-mono text-zinc-400">Supported (4%)</span>
            </div>

            <div className="bg-[#07070A] p-3 rounded-lg border border-purple-500/30 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
                <span className="font-bold text-white">HackerRank</span>
              </div>
              <span className="font-mono text-zinc-400">Beta (1%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
