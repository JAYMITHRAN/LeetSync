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

  // Weekly dataset
  const weeklyData = [
    { day: 'Mon', count: 3 },
    { day: 'Tue', count: 5 },
    { day: 'Wed', count: 2 },
    { day: 'Thu', count: 6 },
    { day: 'Fri', count: 4 },
    { day: 'Sat', count: 8 },
    { day: 'Sun', count: 4 },
  ];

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

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#07070A] select-none text-white">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#261A36] pb-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <span>Developer Overview</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/40 font-mono font-bold">
              Live Syncing
            </span>
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Automated LeetCode solution capture & GitHub repository synchronization
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => onNavigate('statistics')}
            className="px-3 py-1.5 rounded-lg bg-[#12121A] hover:bg-[#1C1C28] border border-purple-500/30 text-xs font-semibold text-zinc-200 hover:text-white flex items-center space-x-1.5 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            <span>Detailed Stats</span>
          </button>
          <button
            onClick={() => onNavigate('ai-insights')}
            className="px-3.5 py-1.5 rounded-lg gradient-btn text-xs font-bold text-white flex items-center space-x-1.5 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>AI Code Analyzer</span>
          </button>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Today's Solved */}
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-purple-500/60 transition-all shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 font-semibold">Today's Solved</span>
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{todaySolvedCount}</span>
            <span className="text-[10px] text-purple-400 font-bold flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +2 vs yesterday
            </span>
          </div>
          <div className="w-full bg-[#07070A] rounded-full h-1 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-red-500 h-full w-4/5 rounded-full" />
          </div>
        </div>

        {/* Card 2: Current Streak */}
        <div className="bg-[#12121A] border border-red-500/30 rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-red-500/60 transition-all shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 font-semibold">Current Streak</span>
            <div className="p-2 rounded-lg bg-red-500/20 text-red-400">
              <Flame className="w-4 h-4 text-red-500 animate-pulse" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{currentStreakDays} Days</span>
            <span className="text-[10px] text-red-400 font-bold">Personal Best! 🔥</span>
          </div>
          <div className="w-full bg-[#07070A] rounded-full h-1 overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-rose-600 h-full w-full rounded-full" />
          </div>
        </div>

        {/* Card 3: GitHub Commits */}
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-purple-500/60 transition-all shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 font-semibold">GitHub Commits</span>
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-300">
              <GitCommit className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{totalCommitsCount}</span>
            <span className="text-[10px] text-zinc-400">Synced to main</span>
          </div>
          <div className="w-full bg-[#07070A] rounded-full h-1 overflow-hidden">
            <div className="bg-purple-500 h-full w-3/4 rounded-full" />
          </div>
        </div>

        {/* Card 4: Pending Sync */}
        <div 
          onClick={() => onNavigate('queue')}
          className="bg-[#12121A] border border-red-500/30 rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-red-500/60 transition-all shadow-lg cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 font-semibold">Pending Sync</span>
            <div className="p-2 rounded-lg bg-red-500/20 text-red-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{pendingCount} Items</span>
            <span className="text-[10px] text-red-400 font-bold flex items-center">
              View Queue <ChevronRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
          <div className="w-full bg-[#07070A] rounded-full h-1 overflow-hidden">
            <div className="bg-red-500 h-full w-1/2 rounded-full" />
          </div>
        </div>

        {/* Card 5: Repository Status */}
        <div 
          onClick={() => onNavigate('repository')}
          className="bg-[#12121A] border border-purple-500/30 rounded-xl p-4 space-y-3 relative overflow-hidden group hover:border-purple-500/60 transition-all shadow-lg cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 font-semibold">Repository Status</span>
            <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
              <GitBranch className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xs font-mono font-black text-purple-300 truncate">Connected</div>
            <div className="text-[10px] text-zinc-400 font-mono truncate mt-0.5">alexdev/leetcode</div>
          </div>
          <div className="w-full bg-[#07070A] rounded-full h-1 overflow-hidden">
            <div className="bg-purple-500 h-full w-full rounded-full" />
          </div>
        </div>
      </div>

      {/* Grid Section: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Submissions Bar Chart */}
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Weekly Submissions</h3>
              <p className="text-[11px] text-zinc-400">Daily accepted solution throughput</p>
            </div>
            <span className="text-xs font-mono font-bold text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded border border-purple-500/30">
              30 total
            </span>
          </div>

          <div className="h-44 flex items-end justify-between pt-4 px-2 space-x-3">
            {weeklyData.map((item) => {
              const heightPct = Math.min(100, (item.count / 8) * 100);
              return (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="text-[10px] font-mono text-purple-300 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    {item.count}
                  </div>
                  <div className="w-full bg-[#07070A] rounded-t-lg h-32 flex items-end p-0.5 overflow-hidden">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full bg-gradient-to-t from-red-600 via-purple-600 to-purple-400 rounded-t-md group-hover:from-red-500 group-hover:to-purple-300 transition-all duration-300 shadow-lg shadow-purple-500/20"
                    />
                  </div>
                  <span className="text-xs font-medium text-zinc-400 group-hover:text-white transition-colors">
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Difficulty Distribution & Languages */}
        <div className="bg-[#12121A] border border-red-500/30 rounded-xl p-5 space-y-4 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">Difficulty Distribution</h3>
              <span className="text-xs font-mono text-zinc-400">{problems.length} solved</span>
            </div>

            <div className="space-y-3">
              <div className="w-full bg-[#07070A] h-3 rounded-full flex overflow-hidden p-0.5">
                <div style={{ width: `${easyPct}%` }} className="bg-purple-500 h-full rounded-l-full" title={`Easy: ${easyCount}`} />
                <div style={{ width: `${mediumPct}%` }} className="bg-red-500 h-full" title={`Medium: ${mediumCount}`} />
                <div style={{ width: `${hardPct}%` }} className="bg-rose-600 h-full rounded-r-full" title={`Hard: ${hardCount}`} />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/30">
                  <div className="font-black text-purple-400">{easyCount}</div>
                  <div className="text-[10px] text-zinc-400">Easy ({easyPct}%)</div>
                </div>
                <div className="p-2 rounded-lg bg-red-500/10 border border-red-500/30">
                  <div className="font-black text-red-400">{mediumCount}</div>
                  <div className="text-[10px] text-zinc-400">Medium ({mediumPct}%)</div>
                </div>
                <div className="p-2 rounded-lg bg-rose-600/20 border border-rose-500/40">
                  <div className="font-black text-rose-400">{hardCount}</div>
                  <div className="text-[10px] text-zinc-400">Hard ({hardPct}%)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-purple-900/30 pt-3 space-y-2">
            <span className="text-xs font-bold text-white">Languages Used</span>
            <div className="space-y-1.5">
              <div>
                <div className="flex justify-between text-[11px] font-mono text-zinc-300">
                  <span>Python 3</span>
                  <span>52%</span>
                </div>
                <div className="w-full bg-[#07070A] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full w-[52%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-mono text-zinc-300">
                  <span>C++ (GCC 12)</span>
                  <span>28%</span>
                </div>
                <div className="w-full bg-[#07070A] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full w-[28%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-mono text-zinc-300">
                  <span>TypeScript</span>
                  <span>20%</span>
                </div>
                <div className="w-full bg-[#07070A] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-rose-500 h-full w-[20%]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* GitHub Contribution Heatmap Preview */}
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">GitHub Contribution Graph</h3>
              <p className="text-[11px] text-zinc-400">365-day solution commit sync matrix</p>
            </div>
            <span className="text-xs text-red-400 font-bold font-mono">100% Synced</span>
          </div>

          <div className="grid grid-cols-16 gap-1.5 pt-2">
            {Array.from({ length: 96 }).map((_, i) => {
              const heat = (i % 7 === 0 || i % 11 === 0) ? (i % 4) + 1 : (i % 3 === 0 ? 1 : 0);
              const heatColors = [
                'bg-[#07070A]',
                'bg-purple-950 border border-purple-800',
                'bg-purple-800',
                'bg-red-700',
                'bg-red-500 glow-red'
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

          <div className="flex items-center justify-between text-[10px] text-zinc-400 pt-2 border-t border-purple-900/30">
            <span>Less</span>
            <div className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#07070A]" />
              <span className="w-2.5 h-2.5 rounded-sm bg-purple-950" />
              <span className="w-2.5 h-2.5 rounded-sm bg-purple-800" />
              <span className="w-2.5 h-2.5 rounded-sm bg-red-700" />
              <span className="w-2.5 h-2.5 rounded-sm bg-red-500" />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Recent Submissions & Activity</h3>
            <p className="text-[11px] text-zinc-400">Accepted solutions synchronized with GitHub repo</p>
          </div>
          <button 
            onClick={() => onNavigate('solutions')}
            className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center space-x-1"
          >
            <span>View All ({problems.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-purple-900/40 text-zinc-400 font-mono">
                <th className="py-2.5 px-3 font-medium">Problem</th>
                <th className="py-2.5 px-3 font-medium">Difficulty</th>
                <th className="py-2.5 px-3 font-medium">Language</th>
                <th className="py-2.5 px-3 font-medium">Submission Time</th>
                <th className="py-2.5 px-3 font-medium">Git Status</th>
                <th className="py-2.5 px-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-950/50">
              {problems.map((problem) => (
                <tr 
                  key={problem.id}
                  onClick={() => onSelectProblem(problem)}
                  className="hover:bg-purple-950/30 transition-colors cursor-pointer group"
                >
                  <td className="py-3 px-3">
                    <div className="flex items-center space-x-2.5">
                      <span className="font-mono text-zinc-500">#{problem.id}</span>
                      <span className="font-bold text-white group-hover:text-purple-400 transition-colors">
                        {problem.title}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${getDifficultyBadge(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-mono text-zinc-200 uppercase bg-[#07070A] px-2 py-0.5 rounded border border-purple-900/50">
                      {problem.language}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-zinc-400">
                    {problem.submissionTime}
                  </td>
                  <td className="py-3 px-3">
                    {problem.gitStatus === 'synced' ? (
                      <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md text-[11px] bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono font-bold">
                        <CheckCircle2 className="w-3 h-3 text-purple-400" />
                        <span>Pushed ({problem.gitCommitHash})</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md text-[11px] bg-red-500/20 text-red-300 border border-red-500/40 font-mono font-bold">
                        <Clock className="w-3 h-3 text-red-400" />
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
                      className="px-2.5 py-1 rounded bg-[#1C1C28] hover:bg-purple-700 text-white font-bold text-xs transition-colors"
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
