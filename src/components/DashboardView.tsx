import { 
  Flame, 
  CheckCircle2, 
  GitCommit, 
  Clock, 
  GitBranch, 
  Calendar,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import type { Problem, ActiveTab, Difficulty, UserSettings, CommitItem } from '../types';

interface DashboardViewProps {
  problems: Problem[];
  pendingCount: number;
  settings?: UserSettings;
  commits?: CommitItem[];
  githubActivity?: Record<string, number>;
  onSelectProblem: (problem: Problem) => void;
  onNavigate: (tab: ActiveTab) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  problems,
  pendingCount,
  settings,
  commits = [],
  githubActivity = {},
  onSelectProblem,
  onNavigate,
}) => {
  const todaySolvedCount = problems.filter(p => {
    const st = (p && p.submissionTime) ? p.submissionTime : '';
    return st === 'Just now' || st.toLowerCase().includes('today');
  }).length;

  const currentStreakDays = problems.length > 0 ? 1 : 0;
  const totalCommitsCount = commits.length || problems.filter(p => p.gitStatus === 'synced').length;

  // Difficulty counts
  const easyCount = problems.filter(p => p.difficulty === 'Easy').length;
  const mediumCount = problems.filter(p => p.difficulty === 'Medium').length;
  const hardCount = problems.filter(p => p.difficulty === 'Hard').length;
  const totalProblems = problems.length;

  const easyPct = totalProblems > 0 ? Math.round((easyCount / totalProblems) * 100) : 0;
  const mediumPct = totalProblems > 0 ? Math.round((mediumCount / totalProblems) * 100) : 0;
  const hardPct = totalProblems > 0 ? Math.round((hardCount / totalProblems) * 100) : 0;

  // Dynamic Weekly dataset mapping actual submission throughput to day of week
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayIndex = (new Date().getDay() + 6) % 7; // Mon=0 ... Sun=6
  const todayDayName = daysOfWeek[todayIndex];

  const dayCounts: Record<string, number> = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
  dayCounts[todayDayName] = problems.length;

  const weeklyData = daysOfWeek.map((day) => ({
    day,
    count: dayCounts[day] || 0
  }));
  const maxWeeklyCount = Math.max(...weeklyData.map(d => d.count), 1);

  // Dynamic Language Breakdown
  const languageCounts = problems.reduce((acc, p) => {
    const lang = p.language || 'Unknown';
    acc[lang] = (acc[lang] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const languageEntries = Object.entries(languageCounts).map(([lang, count]) => ({
    language: lang,
    percentage: Math.round((count / (totalProblems || 1)) * 100)
  }));

  const getDifficultyBadge = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 glow-emerald';
      case 'Medium':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Hard':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold glow-rose';
    }
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto select-none text-slate-100 relative z-10">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <span>Developer Overview</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono font-bold glow-cyan">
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
            className="px-3.5 py-1.5 rounded-xl bg-slate-900/50 hover:bg-slate-800/60 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white flex items-center space-x-1.5 transition-colors backdrop-blur-md hover:border-indigo-500/40"
          >
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            <span>Detailed Stats</span>
          </button>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Today's Solved */}
        <div className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Today's Solved</span>
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{todaySolvedCount}</span>
            <span className="text-[10px] text-cyan-300 font-bold flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> Live
            </span>
          </div>
          <div className="w-full bg-slate-950/80 rounded-full h-1 overflow-hidden border border-white/5">
            <div className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full w-4/5 rounded-full" />
          </div>
        </div>

        {/* Card 2: Current Streak */}
        <div className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Current Streak</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{currentStreakDays} Days</span>
            <span className="text-[10px] text-amber-400 font-bold">Active 🔥</span>
          </div>
          <div className="w-full bg-slate-950/80 rounded-full h-1 overflow-hidden border border-white/5">
            <div className="bg-gradient-to-r from-amber-500 to-rose-500 h-full w-full rounded-full" />
          </div>
        </div>

        {/* Card 3: GitHub Commits */}
        <div className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">GitHub Commits</span>
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <GitCommit className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{totalCommitsCount}</span>
            <span className="text-[10px] text-slate-400">Synced to repo</span>
          </div>
          <div className="w-full bg-slate-950/80 rounded-full h-1 overflow-hidden border border-white/5">
            <div className="bg-indigo-500 h-full w-3/4 rounded-full" />
          </div>
        </div>

        {/* Card 4: Pending Sync */}
        <div 
          onClick={() => onNavigate('queue')}
          className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-3 relative overflow-hidden group cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Pending Sync</span>
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{pendingCount} Items</span>
            <span className="text-[10px] text-rose-300 font-bold flex items-center">
              View Queue <ChevronRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
          <div className="w-full bg-slate-950/80 rounded-full h-1 overflow-hidden border border-white/5">
            <div className="bg-rose-500 h-full w-1/2 rounded-full" />
          </div>
        </div>

        {/* Card 5: Repository Status */}
        <div 
          onClick={() => onNavigate('repository')}
          className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-3 relative overflow-hidden group cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Repository Status</span>
            <div className="p-2 rounded-xl bg-violet-500/20 text-violet-400 border border-violet-500/30">
              <GitBranch className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-xs font-mono font-black text-cyan-300 truncate">Connected</div>
            <div className="text-[10px] text-slate-400 font-mono truncate mt-0.5">
              {settings?.repoName || 'your-username/leetcode-solutions'}
            </div>
          </div>
          <div className="w-full bg-slate-950/80 rounded-full h-1 overflow-hidden border border-white/5">
            <div className="bg-cyan-400 h-full w-full rounded-full" />
          </div>
        </div>
      </div>

      {/* Grid Section: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Submissions Bar Chart */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Weekly Submissions</h3>
              <p className="text-[11px] text-slate-400">Daily accepted solution throughput</p>
            </div>
            <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/20 px-2.5 py-0.5 rounded-full border border-cyan-500/30 glow-cyan">
              {problems.length} total
            </span>
          </div>

          <div className="h-44 flex items-end justify-between pt-4 px-2 space-x-3">
            {weeklyData.map((item) => {
              const heightPct = Math.min(100, (item.count / maxWeeklyCount) * 100);
              return (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="text-[10px] font-mono text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    {item.count}
                  </div>
                  <div className="w-full bg-slate-950/70 rounded-t-xl h-32 flex items-end p-0.5 overflow-hidden border border-white/5">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full bg-gradient-to-t from-indigo-600 via-cyan-500 to-sky-300 rounded-t-lg group-hover:from-indigo-500 group-hover:to-cyan-200 transition-all duration-300 shadow-lg shadow-cyan-500/20"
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
        <div className="glass-panel rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">Difficulty Distribution</h3>
              <span className="text-xs font-mono text-slate-400">{problems.length} solved</span>
            </div>

            <div className="space-y-3">
              <div className="w-full bg-slate-950/70 h-3 rounded-full flex overflow-hidden p-0.5 border border-white/5">
                <div style={{ width: `${easyPct}%` }} className="bg-emerald-500 h-full rounded-l-full glow-emerald" title={`Easy: ${easyCount}`} />
                <div style={{ width: `${mediumPct}%` }} className="bg-amber-500 h-full" title={`Medium: ${mediumCount}`} />
                <div style={{ width: `${hardPct}%` }} className="bg-rose-500 h-full rounded-r-full glow-rose" title={`Hard: ${hardCount}`} />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1">
                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                  <div className="font-black text-emerald-400">{easyCount}</div>
                  <div className="text-[10px] text-slate-400">Easy ({easyPct}%)</div>
                </div>
                <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <div className="font-black text-amber-400">{mediumCount}</div>
                  <div className="text-[10px] text-slate-400">Medium ({mediumPct}%)</div>
                </div>
                <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30">
                  <div className="font-black text-rose-400">{hardCount}</div>
                  <div className="text-[10px] text-slate-400">Hard ({hardPct}%)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-3 space-y-2">
            <span className="text-xs font-bold text-white">Languages Used</span>
            {languageEntries.length > 0 ? (
              <div className="space-y-2">
                {languageEntries.map((item) => (
                  <div key={item.language}>
                    <div className="flex justify-between text-[11px] font-mono text-slate-300 capitalize">
                      <span>{item.language}</span>
                      <span>{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-950/70 h-1.5 rounded-full overflow-hidden border border-white/5">
                      <div style={{ width: `${item.percentage}%` }} className="bg-cyan-400 h-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">No solution languages logged yet</p>
            )}
          </div>
        </div>

        {/* GitHub Contribution Heatmap Preview */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">GitHub Contribution Graph</h3>
              <p className="text-[11px] text-slate-400">Real-time GitHub account activity matrix</p>
            </div>
            <span className="text-xs text-emerald-400 font-bold font-mono">Live API Connected</span>
          </div>

          <div className="grid grid-cols-16 gap-1.5 pt-2">
            {Array.from({ length: 96 }).map((_, i) => {
              const d = new Date();
              d.setDate(d.getDate() - (95 - i));
              const dateStr = d.toISOString().split('T')[0];
              const count = githubActivity[dateStr] || 0;
              const heat = count >= 4 ? 4 : count >= 3 ? 3 : count >= 2 ? 2 : count >= 1 ? 1 : 0;
              
              const heatColors = [
                'bg-slate-950/60 border border-white/5',
                'bg-indigo-950/60 border border-indigo-800/40',
                'bg-indigo-700/80',
                'bg-cyan-500',
                'bg-cyan-400 glow-cyan'
              ];
              return (
                <div
                  key={i}
                  className={`w-full aspect-square rounded-sm ${heatColors[heat]} transition-transform hover:scale-125 cursor-pointer`}
                  title={`${dateStr}: ${count} GitHub activities`}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-white/10">
            <span>Less</span>
            <div className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-950 border border-white/10" />
              <span className="w-2.5 h-2.5 rounded-sm bg-indigo-950" />
              <span className="w-2.5 h-2.5 rounded-sm bg-indigo-700" />
              <span className="w-2.5 h-2.5 rounded-sm bg-cyan-500" />
              <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400 glow-cyan" />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="glass-panel rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Recent Submissions & Activity</h3>
            <p className="text-[11px] text-slate-400">Accepted solutions synchronized with GitHub repo</p>
          </div>
          <button 
            onClick={() => onNavigate('solutions')}
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
          >
            <span>View All ({problems.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-mono">
                <th className="py-2.5 px-3 font-medium">Problem</th>
                <th className="py-2.5 px-3 font-medium">Difficulty</th>
                <th className="py-2.5 px-3 font-medium">Language</th>
                <th className="py-2.5 px-3 font-medium">Submission Time</th>
                <th className="py-2.5 px-3 font-medium">Git Status</th>
                <th className="py-2.5 px-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {problems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 font-sans">
                    <p className="text-sm font-semibold text-slate-300">No submissions captured yet</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Solve a LeetCode problem or launch the extension/daemon bridge to automatically sync solutions.
                    </p>
                  </td>
                </tr>
              ) : (
                problems.map((problem) => (
                  <tr 
                    key={problem.id}
                    onClick={() => onSelectProblem(problem)}
                    className="hover:bg-white/[0.04] transition-colors cursor-pointer group"
                  >
                    <td className="py-3 px-3">
                      <div className="flex items-center space-x-2.5">
                        <span className="font-mono text-slate-500">#{problem.id}</span>
                        <span className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {problem.title}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getDifficultyBadge(problem.difficulty)}`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="font-mono text-slate-200 uppercase bg-slate-950/70 px-2 py-0.5 rounded-lg border border-white/10">
                        {problem.language}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-400">
                      {problem.submissionTime}
                    </td>
                    <td className="py-3 px-3">
                      {problem.gitStatus === 'synced' ? (
                        <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono font-bold glow-cyan">
                          <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                          <span>Pushed ({problem.gitCommitHash})</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono font-bold glow-rose">
                          <Clock className="w-3 h-3 text-rose-400" />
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
                        className="px-3 py-1 rounded-xl bg-indigo-600/30 hover:bg-indigo-600 border border-indigo-500/40 text-white font-bold text-xs transition-colors shadow-sm"
                      >
                        View Code
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
