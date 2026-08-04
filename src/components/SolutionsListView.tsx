import { useState } from 'react';
import { Search, Code2, ChevronRight } from 'lucide-react';
import type { Problem, Difficulty } from '../types';

interface SolutionsListViewProps {
  problems: Problem[];
  onSelectProblem: (problem: Problem) => void;
}

export const SolutionsListView: React.FC<SolutionsListViewProps> = ({
  problems,
  onSelectProblem,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [languageFilter, setLanguageFilter] = useState<string>('all');

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch = 
      problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      problem.id.toString().includes(searchQuery) ||
      problem.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDifficulty = difficultyFilter === 'all' || problem.difficulty === difficultyFilter;
    const matchesLanguage = languageFilter === 'all' || problem.language === languageFilter;

    return matchesSearch && matchesDifficulty && matchesLanguage;
  });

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
      {/* Banner */}
      <div className="border-b border-[#261A36] pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <Code2 className="w-5 h-5 text-purple-400" />
            <span>Synchronized Solutions Library</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Browse all {problems.length} captured LeetCode problems, source files & asymptotic statistics
          </p>
        </div>

        <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 px-3 py-1 rounded-lg border border-red-500/30">
          {filteredProblems.length} matching items
        </span>
      </div>

      {/* Search & Filters Bar */}
      <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-4 flex flex-col md:flex-row items-center gap-3 shadow-lg">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by problem ID, title or tags (e.g. 'Two Sum', 'Array')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#07070A] border border-purple-500/30 focus:border-red-500 rounded-lg pl-9 pr-3 py-2 text-xs text-white outline-none font-sans"
          />
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto">
          {/* Difficulty Filter */}
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="bg-[#07070A] border border-purple-500/30 text-xs text-white rounded-lg px-3 py-2 outline-none font-sans"
          >
            <option value="all">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          {/* Language Filter */}
          <select
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            className="bg-[#07070A] border border-purple-500/30 text-xs text-white rounded-lg px-3 py-2 outline-none uppercase font-sans"
          >
            <option value="all">All Languages</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="typescript">TypeScript</option>
          </select>
        </div>
      </div>

      {/* Solutions Cards / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProblems.map((problem) => (
          <div
            key={problem.id}
            onClick={() => onSelectProblem(problem)}
            className="bg-[#12121A] border border-purple-500/30 rounded-xl p-4 space-y-3 hover:border-red-500/60 cursor-pointer transition-all shadow-lg group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-zinc-500 text-xs font-bold">#{problem.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getDifficultyBadge(problem.difficulty)}`}>
                  {problem.difficulty}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                {problem.title}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {problem.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[9px] px-1.5 py-0.2 rounded bg-[#07070A] text-zinc-300 border border-purple-900/40">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-purple-900/30 flex items-center justify-between text-xs">
              <span className="font-mono text-white uppercase bg-[#07070A] px-2 py-0.5 rounded border border-purple-900/40 font-semibold">
                {problem.language}
              </span>
              <div className="flex items-center space-x-1 text-red-400 font-bold group-hover:translate-x-1 transition-transform">
                <span>View Details</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
