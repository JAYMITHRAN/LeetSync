import React, { useState } from 'react';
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
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Hard':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
    }
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#0F172A] select-none">
      {/* Banner */}
      <div className="border-b border-[#1E293B] pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center space-x-2">
            <Code2 className="w-5 h-5 text-blue-400" />
            <span>Synchronized Solutions Library</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Browse all {problems.length} captured LeetCode problems, source files & asymptotic statistics
          </p>
        </div>

        <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/20">
          {filteredProblems.length} matching items
        </span>
      </div>

      {/* Search & Filters Bar */}
      <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 flex flex-col md:flex-row items-center gap-3 shadow-md">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by problem ID, title or tags (e.g. 'Two Sum', 'Array')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0F172A] border border-[#334155] focus:border-blue-500 rounded-lg pl-9 pr-3 py-2 text-xs text-white outline-none font-sans"
          />
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto">
          {/* Difficulty Filter */}
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="bg-[#0F172A] border border-[#334155] text-xs text-white rounded-lg px-3 py-2 outline-none font-sans"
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
            className="bg-[#0F172A] border border-[#334155] text-xs text-white rounded-lg px-3 py-2 outline-none uppercase font-sans"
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
            className="bg-[#1E293B] border border-[#334155] rounded-xl p-4 space-y-3 hover:border-blue-500/50 cursor-pointer transition-all shadow-md group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-slate-500 text-xs">#{problem.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${getDifficultyBadge(problem.difficulty)}`}>
                  {problem.difficulty}
                </span>
              </div>

              <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                {problem.title}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {problem.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[9px] px-1.5 py-0.2 rounded bg-[#0F172A] text-slate-400 border border-[#334155]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#334155] flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400 uppercase bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                {problem.language}
              </span>
              <div className="flex items-center space-x-1 text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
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
