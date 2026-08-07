import { useState } from 'react';
import { Search, Code2, ChevronRight, Trash2 } from 'lucide-react';
import type { Problem, Difficulty } from '../types';

interface SolutionsListViewProps {
  problems: Problem[];
  onSelectProblem: (problem: Problem) => void;
  onDeleteProblem?: (problemId: number) => void;
}

export const SolutionsListView: React.FC<SolutionsListViewProps> = ({
  problems,
  onSelectProblem,
  onDeleteProblem,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [languageFilter, setLanguageFilter] = useState<string>('all');

  const filteredProblems = problems.filter((problem) => {
    const title = problem?.title || '';
    const tags = Array.isArray(problem?.tags) ? problem.tags : [];
    const sq = searchQuery ? searchQuery.toLowerCase() : '';

    const matchesSearch = 
      title.toLowerCase().includes(sq) ||
      (problem?.id !== undefined ? problem.id.toString().includes(sq) : false) ||
      tags.some(t => (t || '').toLowerCase().includes(sq));

    const matchesDifficulty = difficultyFilter === 'all' || problem.difficulty === difficultyFilter;
    const matchesLanguage = languageFilter === 'all' || problem.language === languageFilter;

    return matchesSearch && matchesDifficulty && matchesLanguage;
  });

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
      {/* Banner */}
      <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <Code2 className="w-5 h-5 text-cyan-400" />
            <span>Synchronized Solutions Library</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Browse all {problems.length} captured LeetCode problems, source files & asymptotic statistics
          </p>
        </div>

        <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/15 px-3 py-1 rounded-full border border-cyan-500/30 glow-cyan">
          {filteredProblems.length} matching items
        </span>
      </div>

      {/* Search & Filters Bar */}
      <div className="glass-panel rounded-2xl p-4 flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by problem ID, title or tags (e.g. 'Two Sum', 'Array')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full glass-input rounded-xl pl-10 pr-4 py-2 text-xs font-sans placeholder-slate-400"
          />
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto">
          {/* Difficulty Filter */}
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="glass-input rounded-xl px-3 py-2 text-xs font-sans outline-none cursor-pointer"
          >
            <option value="all" className="bg-slate-900 text-white">All Difficulties</option>
            <option value="Easy" className="bg-slate-900 text-white">Easy</option>
            <option value="Medium" className="bg-slate-900 text-white">Medium</option>
            <option value="Hard" className="bg-slate-900 text-white">Hard</option>
          </select>

          {/* Language Filter */}
          <select
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            className="glass-input rounded-xl px-3 py-2 text-xs font-sans uppercase outline-none cursor-pointer"
          >
            <option value="all" className="bg-slate-900 text-white">All Languages</option>
            <option value="python" className="bg-slate-900 text-white">Python</option>
            <option value="cpp" className="bg-slate-900 text-white">C++</option>
            <option value="typescript" className="bg-slate-900 text-white">TypeScript</option>
          </select>
        </div>
      </div>

      {/* Solutions Cards / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProblems.map((problem) => (
          <div
            key={problem.id}
            className="glass-panel glass-panel-hover rounded-2xl p-4 space-y-3 cursor-pointer group flex flex-col justify-between relative"
          >
            <div 
              onClick={() => onSelectProblem(problem)}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-slate-400 text-xs font-bold">#{problem.id}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getDifficultyBadge(problem.difficulty)}`}>
                  {problem.difficulty}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors pr-6">
                {problem.title}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {problem.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[9px] px-2 py-0.5 rounded-lg bg-slate-950/70 text-slate-300 border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="font-mono text-cyan-300 uppercase bg-slate-950/70 px-2.5 py-0.5 rounded-lg border border-white/10 font-semibold">
                {problem.language}
              </span>

              <div className="flex items-center space-x-2">
                {onDeleteProblem && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`Remove solution #${problem.id} (${problem.title}) from workspace?`)) {
                        onDeleteProblem(problem.id);
                      }
                    }}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/30 text-rose-400 hover:text-rose-200 border border-rose-500/20 transition-colors"
                    title="Delete solution from list"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}

                <div 
                  onClick={() => onSelectProblem(problem)}
                  className="flex items-center space-x-1 text-cyan-400 font-bold group-hover:translate-x-1 transition-transform"
                >
                  <span>View</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
