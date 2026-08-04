import React from 'react';
import { 
  Flame, 
  CheckCircle2, 
  GitCommit, 
  Clock, 
  GitBranch, 
  Calendar,
  ChevronRight,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import type { Problem, ActiveTab, Difficulty } from '../types';

interface DashboardViewProps {
  problems: Problem[];
  pendingCount: number;
  onSelectProblem: (problem: Problem) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  problems,
  pendingCount,
  onSelectProblem,
  onNavigate,
}) => {
  // KPI Calculations
  const todaySolvedCount = 4;
  const currentStreakDays = 24;
  const totalCommitsCount = 142;

  // Difficulty counts
  const easyCount = problems.filter(p => p.difficulty === 'Easy').length;
  const mediumCount = problems.filter(p => p.difficulty === 'Medium').length;
  const hardCount = problems.filter(p => p.difficulty === 'Hard').length;
  const totalProblems = problems.length || 1;

  const easyPct = Math.round((easyCount / totalProblems) * 100);
  const mediumPct = Math.round((mediumCount / totalProblems) * 100);
  const hardPct = Math.round((hardCount / totalProblems) * 100);

  // Weekly submissions dataset (Mon-Sun)
  const weeklyData = [
    { day: 'Mon', count: 3, target: 4 },
    { day: 'Tue', count: 5, target: 4 },
    { day: 'Wed', count: 2, target: 4 },
    { day: 'Thu', count: 6, target: 4 },
    { day: 'Fri', count: 4, target: 4 },
    { day: 'Sat', count: 8, target: 4 },
    { day: 'Sun', count: 4, target: 4 },
  ];

  // Helper for difficulty badge styling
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

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#0F172A] select-none">
      {/* Top Welcome Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#1E293B] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center space-x-2">
            <span>Developer Overview</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono">
              Live Syncing
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Automated LeetCode solution capture & GitHub repository synchronization
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onNavigate('statistics')}
            className="px-3 py-1.5 rounded-lg bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-xs font-medium text-slate-300 flex items-center space-x-1.5 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-blue-400" />
            <span>Detailed Stats</span>
          </button>
          <button
            onClick={() => onNavigate('ai-insights')}
            className="px-3 py-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-xs font-medium text-purple-300 flex items-center space-x-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>AI Code Analyzer</span>
          </button>
        </div>
      </div>

      {/* 5 Large KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Today's Solved Problems */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-blue-500/50 transition-all shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Today's Solved</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-white">{todaySolvedCount}</span>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +2 vs yesterday
            </span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
            <div className="bg-emerald-500 h-full w-4/5 rounded-full" />
          </div>
        </div>

        {/* Card 2: Current Streak */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-amber-500/50 transition-all shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Current Streak</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-white">{currentStreakDays} Days</span>
            <span className="text-[10px] text-amber-400 font-semibold">Personal Best! 🔥</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
            <div className="bg-amber-500 h-full w-full rounded-full" />
          </div>
        </div>

        {/* Card 3: GitHub Commits */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-blue-500/50 transition-all shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">GitHub Commits</span>
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <GitCommit className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-white">{totalCommitsCount}</span>
            <span className="text-[10px] text-slate-400">Synced to main</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
            <div className="bg-blue-500 h-full w-3/4 rounded-full" />
          </div>
        </div>

        {/* Card 4: Pending Sync */}
        <div 
          onClick={() => onNavigate('queue')}
          className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-purple-500/50 transition-all shadow-md cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Pending Sync</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-white">{pendingCount} Items</span>
            <span className="text-[10px] text-purple-400 font-semibold flex items-center">
              View Queue <ChevronRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
            <div className="bg-purple-500 h-full w-1/2 rounded-full" />
          </div>
        </div>

        {/* Card 5: Repository Status */}
        <div 
          onClick={() => onNavigate('repository')}
          className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-emerald-500/50 transition-all shadow-md cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Repository Status</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <GitBranch className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xs font-mono font-bold text-emerald-400 truncate">Connected</div>
            <div className="text-[10px] text-slate-400 font-mono truncate mt-0.5">alexdev/leetcode</div>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
            <div className="bg-emerald-500 h-full w-full rounded-full" />
          </div>
        </div>
      </div>

      {/* Grid Section: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Submissions Bar Chart */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Weekly Submissions</h3>
              <p className="text-[11px] text-slate-400">Daily accepted solution throughput</p>
            </div>
            <span className="text-xs font-mono font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">
              30 total
            </span>
          </div>

          {/* Bar Chart Visual */}
          <div className="h-44 flex items-end justify-between pt-4 px-2 space-x-3">
            {weeklyData.map((item) => {
              const heightPct = Math.min(100, (item.count / 8) * 100);
              return (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.count}
                  </div>
                  <div className="w-full bg-slate-800 rounded-t-lg h-32 flex items-end p-0.5 overflow-hidden">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-md group-hover:from-blue-500 group-hover:to-blue-300 transition-all duration-300 shadow-lg shadow-blue-500/20"
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-400 group-hover:text-white transition-colors">
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Difficulty Distribution & Languages */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">Difficulty Distribution</h3>
              <span className="text-xs font-mono text-slate-400">{problems.length} solved</span>
            </div>

            {/* Difficulty Stack Bar */}
            <div className="space-y-3">
              <div className="w-full bg-slate-800 h-3 rounded-full flex overflow-hidden p-0.5">
                <div style={{ width: `${easyPct}%` }} className="bg-emerald-500 h-full rounded-l-full" title={`Easy: ${easyCount}`} />
                <div style={{ width: `${mediumPct}%` }} className="bg-amber-500 h-full" title={`Medium: ${mediumCount}`} />
                <div style={{ width: `${hardPct}%` }} className="bg-red-500 h-full rounded-r-full" title={`Hard: ${hardCount}`} />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <div className="font-bold text-emerald-400">{easyCount}</div>
                  <div className="text-[10px] text-slate-400">Easy ({easyPct}%)</div>
                </div>
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                  <div className="font-bold text-amber-400">{mediumCount}</div>
                  <div className="text-[10px] text-slate-400">Medium ({mediumPct}%)</div>
                </div>
                <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/20">
                  <div className="font-bold text-red-400">{hardCount}</div>
                  <div className="text-[10px] text-slate-400">Hard ({hardPct}%)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Language Breakdown */}
          <div className="border-t border-[#334155] pt-3 space-y-2">
            <span className="text-xs font-bold text-slate-300">Languages Used</span>
            <div className="space-y-1.5">
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-300">
                  <span>Python 3</span>
                  <span>52%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full w-[52%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-300">
                  <span>C++ (GCC 12)</span>
                  <span>28%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full w-[28%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-300">
                  <span>TypeScript</span>
                  <span>20%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[20%]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* GitHub Contribution Heatmap Preview */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">GitHub Contribution Graph</h3>
              <p className="text-[11px] text-slate-400">365-day solution commit sync matrix</p>
            </div>
            <span className="text-xs text-emerald-400 font-semibold font-mono">100% Synced</span>
          </div>

          {/* Mini Heatmap Matrix */}
          <div className="grid grid-cols-16 gap-1.5 pt-2">
            {Array.from({ length: 96 }).map((_, i) => {
              const heat = (i % 7 === 0 || i % 11 === 0) ? (i % 4) + 1 : (i % 3 === 0 ? 1 : 0);
              const heatColors = [
                'bg-slate-800',
                'bg-emerald-950 border border-emerald-800',
                'bg-emerald-800',
                'bg-emerald-600',
                'bg-emerald-400 shadow-sm shadow-emerald-400/50'
              ];
              return (
                <div
                  key={i}
                  className={`w-full aspect-square rounded-sm ${heatColors[heat]} transition-transform hover:scale-125 cursor-pointer`}
                  title={`Day ${i + 1}: ${heat * 2} commits`}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-[#334155]">
            <span>Less</span>
            <div className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-800" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-950" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-800" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600" />
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 space-y-4 shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Recent Submissions & Activity</h3>
            <p className="text-[11px] text-slate-400">Accepted solutions synchronized with GitHub repo</p>
          </div>
          <button 
            onClick={() => onNavigate('solutions')}
            className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center space-x-1"
          >
            <span>View All ({problems.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#334155] text-slate-400 font-mono">
                <th className="py-2.5 px-3 font-medium">Problem</th>
                <th className="py-2.5 px-3 font-medium">Difficulty</th>
                <th className="py-2.5 px-3 font-medium">Language</th>
                <th className="py-2.5 px-3 font-medium">Submission Time</th>
                <th className="py-2.5 px-3 font-medium">Git Status</th>
                <th className="py-2.5 px-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#334155]/60">
              {problems.map((problem) => (
                <tr 
                  key={problem.id}
                  onClick={() => onSelectProblem(problem)}
                  className="hover:bg-slate-800/60 transition-colors cursor-pointer group"
                >
                  <td className="py-3 px-3">
                    <div className="flex items-center space-x-2.5">
                      <span className="font-mono text-slate-500">#{problem.id}</span>
                      <span className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                        {problem.title}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${getDifficultyBadge(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-mono text-slate-300 uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                      {problem.language}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-400">
                    {problem.submissionTime}
                  </td>
                  <td className="py-3 px-3">
                    {problem.gitStatus === 'synced' ? (
                      <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md text-[11px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Pushed ({problem.gitCommitHash})</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md text-[11px] bg-purple-500/10 text-purple-400 border border-purple-500/20 font-mono">
                        <Clock className="w-3 h-3 text-purple-400" />
                        <span>Pending</span>
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProblem(problem);
                      }}
                      className="px-2.5 py-1 rounded bg-[#334155] hover:bg-blue-600 text-slate-200 hover:text-white font-medium text-xs transition-colors"
                    >
                      View Code
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
