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
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'Medium':
        return 'bg-red-500/20 text-red-300 border-red-500/40';
      case 'Hard':
        return 'bg-rose-600/30 text-rose-300 border-rose-500/60 font-bold';
    }
  };

  const pendingCount = queue.filter(q => q.status === 'pending').length;
  const failedCount = queue.filter(q => q.status === 'failed').length;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#07070A] select-none text-white">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#261A36] pb-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center space-x-2">
            <RefreshCw className={`w-5 h-5 text-red-400 ${isSyncing ? 'spin-sync' : ''}`} />
            <span>Synchronization Queue</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Asynchronous background status tracking for pending or failed GitHub pushes
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onSimulateNewAccept}
            className="px-3 py-1.5 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-xs font-bold text-purple-300 flex items-center space-x-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Simulate Solution (+1)</span>
          </button>

          <button
            onClick={onSyncAll}
            disabled={isSyncing || queue.length === 0}
            className="px-4 py-1.5 rounded-lg gradient-btn disabled:opacity-50 text-white font-bold text-xs flex items-center space-x-1.5 transition-all active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSyncing ? 'Processing Queue...' : 'Sync All Queue'}</span>
          </button>

          {queue.length > 0 && (
            <button
              onClick={onClearQueue}
              className="px-3 py-1.5 rounded-lg bg-[#12121A] hover:bg-red-500/20 border border-purple-500/30 text-xs font-bold text-zinc-400 hover:text-red-400 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-4 flex items-center justify-between shadow-lg">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-zinc-400">Total Queued</span>
            <div className="text-2xl font-black text-white font-mono">{queue.length}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-4 flex items-center justify-between shadow-lg">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-purple-400">Pending Sync</span>
            <div className="text-2xl font-black text-purple-300 font-mono">{pendingCount}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#12121A] border border-red-500/30 rounded-xl p-4 flex items-center justify-between shadow-lg">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-red-400">Failed Retries</span>
            <div className="text-2xl font-black text-red-400 font-mono">{failedCount}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-red-500/20 text-red-400">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Queue Table */}
      <div className="bg-[#12121A] border border-purple-500/30 rounded-xl p-5 space-y-4 shadow-lg">
        <h3 className="text-sm font-bold text-white flex items-center justify-between">
          <span>Queued Payloads for GitHub Repository</span>
          <span className="text-xs font-mono text-zinc-400">
            Target Branch: <code className="text-red-400 font-bold">main</code>
          </span>
        </h3>

        {queue.length === 0 ? (
          <div className="py-12 text-center space-y-3 bg-[#07070A] rounded-xl border border-purple-500/30">
            <CheckCircle2 className="w-10 h-10 text-purple-400 mx-auto opacity-80 glow-purple" />
            <h4 className="text-sm font-bold text-white">Queue is completely empty!</h4>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              All accepted submissions have been pushed to GitHub. Click 'Simulate Solution' to test queueing.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-purple-900/40 text-zinc-400 font-mono">
                  <th className="py-2.5 px-3 font-medium">Problem</th>
                  <th className="py-2.5 px-3 font-medium">Difficulty</th>
                  <th className="py-2.5 px-3 font-medium">Language</th>
                  <th className="py-2.5 px-3 font-medium">Captured Time</th>
                  <th className="py-2.5 px-3 font-medium">Sync Status</th>
                  <th className="py-2.5 px-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-950/50">
                {queue.map((item) => (
                  <tr key={item.id} className="hover:bg-purple-950/30 transition-colors group">
                    <td className="py-3 px-3">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-zinc-500">#{item.problemId}</span>
                        <span className="font-bold text-white group-hover:text-purple-400 transition-colors">
                          {item.problemTitle}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getDifficultyBadge(item.difficulty)}`}>
                        {item.difficulty}
                      </span>
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-mono text-zinc-200 uppercase bg-[#07070A] px-2 py-0.5 rounded border border-purple-900/50">
                        {item.language}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-zinc-400 font-mono">
                      {item.timestamp}
                    </td>

                    <td className="py-3 px-3">
                      {item.status === 'pending' && (
                        <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded text-[11px] bg-purple-500/20 text-purple-300 border border-purple-500/40 font-mono font-bold">
                          <Clock className="w-3 h-3 text-purple-400" />
                          <span>Pending</span>
                        </span>
                      )}
                      {item.status === 'syncing' && (
                        <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded text-[11px] bg-red-500/20 text-red-300 border border-red-500/40 font-mono font-bold">
                          <RefreshCw className="w-3 h-3 text-red-400 spin-sync" />
                          <span>Syncing...</span>
                        </span>
                      )}
                      {item.status === 'failed' && (
                        <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded text-[11px] bg-rose-600/30 text-rose-300 border border-rose-500/50 font-mono font-bold">
                          <AlertCircle className="w-3 h-3 text-rose-400" />
                          <span>Failed ({item.error || 'Network'})</span>
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <button
                          onClick={() => onRetry(item.id)}
                          className="p-1.5 rounded bg-[#1C1C28] hover:bg-purple-600 text-white transition-colors"
                          title="Retry Sync"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(item.id)}
                          className="p-1.5 rounded bg-[#1C1C28] hover:bg-red-600 text-white transition-colors"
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
