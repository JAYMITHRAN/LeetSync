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
  githubActivity?: Record<string, number>;
}

export const StatisticsView: React.FC<StatisticsViewProps> = ({ problems, githubActivity = {} }) => {
  const totalProblems = problems.length;
  const easyCount = problems.filter(p => p.difficulty === 'Easy').length;
  const mediumCount = problems.filter(p => p.difficulty === 'Medium').length;
  const hardCount = problems.filter(p => p.difficulty === 'Hard').length;
  const longestStreak = problems.length > 0 ? 1 : 0;
  const uniqueLanguages = Array.from(new Set(problems.map(p => p.language)));
  const languagesCount = uniqueLanguages.length;

  const easyPct = totalProblems > 0 ? Math.round((easyCount / totalProblems) * 100) : 0;
  const mediumPct = totalProblems > 0 ? Math.round((mediumCount / totalProblems) * 100) : 0;
  const hardPct = totalProblems > 0 ? Math.round((hardCount / totalProblems) * 100) : 0;

  // Dynamic Monthly Activity Trend derived from real GitHub activity and solution captures
  const allMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthCounts: Record<string, number> = {};
  allMonths.forEach(m => { monthCounts[m] = 0; });

  Object.entries(githubActivity).forEach(([dateStr, count]) => {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      const monthName = allMonths[d.getMonth()];
      monthCounts[monthName] = (monthCounts[monthName] || 0) + count;
    }
  });

  const currentMonthName = allMonths[new Date().getMonth()];
  if (monthCounts[currentMonthName] === 0 && problems.length > 0) {
    monthCounts[currentMonthName] = problems.length;
  }

  const monthlyActivity = allMonths.map(month => ({
    month,
    count: monthCounts[month] || 0
  }));
  const maxMonthlyCount = Math.max(...monthlyActivity.map(m => m.count), 1);

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto select-none text-slate-100 relative z-10">
      {/* Banner */}
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-xl font-black text-white flex items-center space-x-2">
          <BarChart3 className="w-5 h-5 text-cyan-400" />
          <span>Analytics & Statistics</span>
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Comprehensive historical metrics, streak breakdown & platform performance
        </p>
      </div>

      {/* 6 Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Solved</span>
          <div className="text-2xl font-black text-white font-mono">{totalProblems}</div>
          <span className="text-[10px] text-cyan-300 flex items-center font-bold">
            <TrendingUp className="w-3 h-3 mr-0.5" /> Dynamic
          </span>
        </div>

        <div className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-emerald-400">Easy</span>
          <div className="text-2xl font-black text-emerald-300 font-mono glow-emerald">{easyCount}</div>
          <span className="text-[10px] text-slate-400">{easyPct}% of total</span>
        </div>

        <div className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-amber-400">Medium</span>
          <div className="text-2xl font-black text-amber-300 font-mono">{mediumCount}</div>
          <span className="text-[10px] text-slate-400">{mediumPct}% of total</span>
        </div>

        <div className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-rose-400">Hard</span>
          <div className="text-2xl font-black text-rose-400 font-mono glow-rose">{hardCount}</div>
          <span className="text-[10px] text-slate-400">{hardPct}% of total</span>
        </div>

        <div className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-amber-300">Longest Streak</span>
          <div className="text-2xl font-black text-amber-400 font-mono flex items-center">
            {longestStreak} <Flame className="w-4 h-4 ml-1 text-amber-400 inline animate-pulse" />
          </div>
          <span className="text-[10px] text-slate-400">Days consecutive</span>
        </div>

        <div className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Languages</span>
          <div className="text-2xl font-black text-white font-mono">{languagesCount}</div>
          <span className="text-[10px] text-slate-400 truncate block">
            {uniqueLanguages.length > 0 ? uniqueLanguages.join(', ') : 'None'}
          </span>
        </div>
      </div>

      {/* Full Year GitHub Contribution Heatmap */}
      <div className="glass-panel rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>Full Year GitHub Solution Heatmap</span>
            </h3>
            <p className="text-[11px] text-slate-400">52-week activity calendar powered by GitHub API</p>
          </div>
          <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/20 px-3 py-1 rounded-full border border-cyan-500/40 glow-cyan">
            {totalProblems} Solutions Pushed
          </span>
        </div>

        {/* Heatmap Grid */}
        <div className="overflow-x-auto pt-2">
          <div 
            className="min-w-[700px]"
            style={{ display: 'grid', gridTemplateRows: 'repeat(7, minmax(0, 1fr))', gridAutoFlow: 'column', gap: '0.25rem' }}
          >
            {Array.from({ length: 364 }).map((_, i) => {
              const targetDate = new Date();
              targetDate.setDate(targetDate.getDate() - (363 - i));
              const year = targetDate.getFullYear();
              const month = String(targetDate.getMonth() + 1).padStart(2, '0');
              const day = String(targetDate.getDate()).padStart(2, '0');
              const dateStr = `${year}-${month}-${day}`;

              const count = githubActivity[dateStr] || 0;
              const heat = count >= 6 ? 4 : count >= 3 ? 3 : count >= 2 ? 2 : count >= 1 ? 1 : 0;

              const heatClasses = [
                'bg-slate-950/70 border border-white/5',
                'bg-emerald-900/90 border border-emerald-500/30 glow-emerald',
                'bg-emerald-600 border border-emerald-400 glow-emerald',
                'bg-emerald-400 border border-emerald-300 glow-emerald',
                'bg-cyan-300 border border-cyan-200 glow-cyan font-bold'
              ];
              return (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-sm ${heatClasses[heat]} transition-transform hover:scale-150 cursor-pointer`}
                  title={`${dateStr}: ${count} GitHub commits / activities`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid: Monthly Bar Chart & Difficulty Donut & Platform Usage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Activity */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span>Monthly Activity Trend</span>
          </h3>

          <div className="h-44 flex items-end justify-between px-2 space-x-2 pt-2">
            {monthlyActivity.map((item) => {
              const heightPct = Math.min(100, (item.count / maxMonthlyCount) * 100);
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="text-[10px] font-mono text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    {item.count}
                  </div>
                  <div className="w-full bg-slate-950/70 rounded-t h-32 flex items-end overflow-hidden p-0.5 border border-white/5">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full bg-gradient-to-t from-indigo-600 via-cyan-500 to-sky-300 rounded-t group-hover:from-indigo-500 group-hover:to-cyan-200 transition-all shadow-lg shadow-cyan-500/20"
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{item.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Difficulty Distribution Donut / Progress */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <PieChart className="w-4 h-4 text-indigo-400" />
            <span>Difficulty Breakdown</span>
          </h3>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-emerald-300">Easy ({easyCount})</span>
                <span className="text-slate-400">{easyPct}%</span>
              </div>
              <div className="w-full bg-slate-950/70 h-2.5 rounded-full overflow-hidden border border-white/5">
                <div style={{ width: `${easyPct}%` }} className="bg-emerald-500 h-full glow-emerald" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-amber-400">Medium ({mediumCount})</span>
                <span className="text-slate-400">{mediumPct}%</span>
              </div>
              <div className="w-full bg-slate-950/70 h-2.5 rounded-full overflow-hidden border border-white/5">
                <div style={{ width: `${mediumPct}%` }} className="bg-amber-500 h-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-rose-400">Hard ({hardCount})</span>
                <span className="text-slate-400">{hardPct}%</span>
              </div>
              <div className="w-full bg-slate-950/70 h-2.5 rounded-full overflow-hidden border border-white/5">
                <div style={{ width: `${hardPct}%` }} className="bg-rose-500 h-full glow-rose" />
              </div>
            </div>
          </div>
        </div>

        {/* Platform Usage */}
        <div className="glass-panel rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Globe className="w-4 h-4 text-violet-400" />
            <span>Platform Integration Usage</span>
          </h3>

          <div className="space-y-3 pt-2 text-xs">
            <div className="glass-panel p-3.5 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 glow-amber" />
                <span className="font-bold text-white">LeetCode.com</span>
              </div>
              <span className="font-mono text-amber-300 font-bold">Primary Engine (Active)</span>
            </div>

            <div className="glass-panel p-3.5 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 glow-cyan" />
                <span className="font-bold text-white">GitHub Repository</span>
              </div>
              <span className="font-mono text-cyan-300 font-bold">Target Repository (Connected)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
