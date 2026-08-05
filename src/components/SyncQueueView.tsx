import { 
  RefreshCw, 
  Trash2, 
  Play, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Sparkles,
  Layers
} from 'lucide-react';
import type { SyncQueueItem, Difficulty } from '../types';

interface SyncQueueViewProps {
  queue: SyncQueueItem[];
  isSyncing: boolean;
  onRetry: (id: string) => void;
  onDelete: (id: string) => void;
  onSyncAll: () => void;
  onClearQueue: () => void;
  onSimulateNewAccept: () => void;
}

export const SyncQueueView: React.FC<SyncQueueViewProps> = ({
  queue,
  isSyncing,
  onRetry,
  onDelete,
  onSyncAll,
  onClearQueue,
  onSimulateNewAccept,
}) => {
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

  const pendingCount = queue.filter(q => q.status === 'pending').length;
  const failedCount = queue.filter(q => q.status === 'failed').length;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto select-none text-slate-100 relative z-10">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <RefreshCw className={`w-5 h-5 text-cyan-400 ${isSyncing ? 'spin-sync' : ''}`} />
            <span>Synchronization Queue</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Asynchronous background status tracking for pending or failed GitHub pushes
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onSimulateNewAccept}
            className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-xs font-bold text-cyan-300 flex items-center space-x-1.5 transition-colors glow-cyan"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Simulate Solution (+1)</span>
          </button>

          <button
            onClick={onSyncAll}
            disabled={isSyncing || queue.length === 0}
            className="px-4 py-1.5 rounded-xl gradient-btn disabled:opacity-50 text-white font-bold text-xs flex items-center space-x-1.5 transition-all active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSyncing ? 'Processing Queue...' : 'Sync All Queue'}</span>
          </button>

          {queue.length > 0 && (
            <button
              onClick={onClearQueue}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900/50 hover:bg-rose-500/20 border border-white/10 text-xs font-bold text-slate-400 hover:text-rose-400 transition-colors backdrop-blur-md"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Queued</span>
            <div className="text-2xl font-black text-white font-mono">{queue.length}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-cyan-400">Pending Sync</span>
            <div className="text-2xl font-black text-cyan-300 font-mono glow-cyan">{pendingCount}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-rose-400">Failed Retries</span>
            <div className="text-2xl font-black text-rose-400 font-mono glow-rose">{failedCount}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Queue Table */}
      <div className="glass-panel rounded-2xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center justify-between">
          <span>Queued Payloads for GitHub Repository</span>
          <span className="text-xs font-mono text-slate-400">
            Target Branch: <code className="text-cyan-400 font-bold">main</code>
          </span>
        </h3>

        {queue.length === 0 ? (
          <div className="py-12 text-center space-y-3 bg-slate-950/70 rounded-xl border border-white/10">
            <CheckCircle2 className="w-10 h-10 text-cyan-400 mx-auto opacity-80 glow-cyan" />
            <h4 className="text-sm font-bold text-white">Queue is completely empty!</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              All accepted submissions have been pushed to GitHub. Click 'Simulate Solution' to test queueing.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-mono">
                  <th className="py-2.5 px-3 font-medium">Problem</th>
                  <th className="py-2.5 px-3 font-medium">Difficulty</th>
                  <th className="py-2.5 px-3 font-medium">Language</th>
                  <th className="py-2.5 px-3 font-medium">Captured Time</th>
                  <th className="py-2.5 px-3 font-medium">Sync Status</th>
                  <th className="py-2.5 px-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {queue.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.04] transition-colors group">
                    <td className="py-3 px-3">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-slate-500">#{item.problemId}</span>
                        <span className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {item.problemTitle}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getDifficultyBadge(item.difficulty)}`}>
                        {item.difficulty}
                      </span>
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-mono text-slate-200 uppercase bg-slate-950/70 px-2 py-0.5 rounded-lg border border-white/10">
                        {item.language}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-slate-400 font-mono">
                      {item.timestamp}
                    </td>

                    <td className="py-3 px-3">
                      {item.status === 'pending' && (
                        <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono font-bold glow-cyan">
                          <Clock className="w-3 h-3 text-cyan-400" />
                          <span>Pending</span>
                        </span>
                      )}
                      {item.status === 'syncing' && (
                        <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono font-bold glow-indigo">
                          <RefreshCw className="w-3 h-3 text-indigo-400 spin-sync" />
                          <span>Syncing...</span>
                        </span>
                      )}
                      {item.status === 'failed' && (
                        <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono font-bold glow-rose">
                          <AlertCircle className="w-3 h-3 text-rose-400" />
                          <span>Failed ({item.error || 'Network'})</span>
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => onRetry(item.id)}
                          className="p-2 rounded-xl bg-slate-900/60 hover:bg-cyan-600 text-white transition-colors border border-white/10"
                          title="Retry Sync"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(item.id)}
                          className="p-2 rounded-xl bg-slate-900/60 hover:bg-rose-600 text-white transition-colors border border-white/10"
                          title="Delete from Queue"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
