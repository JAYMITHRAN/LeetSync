import { useState } from 'react';
import { 
  INITIAL_SETTINGS, 
  MOCK_PROBLEMS, 
  MOCK_QUEUE, 
  MOCK_COMMITS, 
  MOCK_FILE_TREE 
} from './mock/data';
import type { 
  Problem, 
  SyncQueueItem, 
  CommitItem, 
  FileTreeNode, 
  UserSettings, 
  ActiveTab, 
  Toast 
} from './types';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/ToastContainer';
import { EmptyStateView } from './components/EmptyStateView';
import { DashboardView } from './components/DashboardView';
import { SolutionDetailsView } from './components/SolutionDetailsView';
import { RepositoryView } from './components/RepositoryView';
import { SyncQueueView } from './components/SyncQueueView';
import { StatisticsView } from './components/StatisticsView';
import { AIInsightsView } from './components/AIInsightsView';
import { SettingsView } from './components/SettingsView';
import { SolutionsListView } from './components/SolutionsListView';

export function App() {
  const [settings, setSettings] = useState<UserSettings>(INITIAL_SETTINGS);
  const [problems, setProblems] = useState<Problem[]>(MOCK_PROBLEMS);
  const [queue, setQueue] = useState<SyncQueueItem[]>(MOCK_QUEUE);
  const [commits, setCommits] = useState<CommitItem[]>(MOCK_COMMITS);
  const [fileTree] = useState<FileTreeNode>(MOCK_FILE_TREE);

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(MOCK_PROBLEMS[0]);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [showEmptyState, setShowEmptyState] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Toast Helper
  const addToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const newToast: Toast = {
      id: `toast-${Date.now()}-${Math.random()}`,
      title,
      message,
      type,
      timestamp: 'Just now'
    };
    setToasts((prev) => [newToast, ...prev.slice(0, 4)]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4500);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Trigger Live Sync Action
  const handleTriggerSync = () => {
    if (isSyncing) return;
    setIsSyncing(true);
    addToast('Sync Process Initialized', 'Connecting to GitHub repository alexdev/leetcode-solutions...', 'info');

    setTimeout(() => {
      // Simulate pushing pending item from queue
      if (queue.length > 0) {
        const itemToSync = queue[0];
        setQueue((prev) => prev.filter((q) => q.id !== itemToSync.id));

        const newProblem: Problem = {
          id: itemToSync.problemId,
          title: itemToSync.problemTitle,
          slug: itemToSync.problemTitle.toLowerCase().replace(/\s+/g, '-'),
          difficulty: itemToSync.difficulty,
          tags: ['Array', 'Search'],
          runtime: '24 ms',
          runtimePercentile: 96.1,
          memory: '15.4 MB',
          memoryPercentile: 90.2,
          language: itemToSync.language,
          code: `// Auto-synchronized solution for ${itemToSync.problemTitle}\nexport function solve() {\n  return true;\n}`,
          readmeContent: `# ${itemToSync.problemId}. ${itemToSync.problemTitle}\n\nAutomated LeetCode capture solution.`,
          aiExplanation: `### AI Analysis for ${itemToSync.problemTitle}\nOptimal O(N) execution captured via LeetSync.`,
          submissionTime: 'Just now',
          gitStatus: 'synced',
          gitCommitHash: 'c4b3a21',
          gitBranch: 'main',
          timeComplexity: 'O(N)',
          spaceComplexity: 'O(1)'
        };

        setProblems((prev) => [newProblem, ...prev]);

        setCommits((prev) => [
          {
            hash: 'c4b3a21',
            message: `feat(leetcode): solve #${itemToSync.problemId} ${itemToSync.problemTitle} [${itemToSync.difficulty}]`,
            date: 'Just now',
            author: 'Alex Dev <alex@dev.io>',
            filesCount: 2,
            problemId: itemToSync.problemId
          },
          ...prev
        ]);
      }

      setIsSyncing(false);
      addToast('Accepted Solution Detected', '200. Number of Islands captured from Chrome extension.', 'success');
      addToast('Git Commit Successful', 'Created commit c4b3a21 on branch main.', 'success');
      addToast('Git Push Successful', 'Pushed 1 commit to origin/main on GitHub.', 'success');
      addToast('Repository Updated', 'Local folder structure and README synchronized.', 'info');
    }, 1800);
  };

  // Simulate receiving a new solution from Chrome extension
  const handleSimulateNewAccept = () => {
    const newQueueItem: SyncQueueItem = {
      id: `q-${Date.now()}`,
      problemId: 15,
      problemTitle: '3Sum',
      difficulty: 'Medium',
      language: 'python',
      timestamp: 'Just now',
      status: 'pending',
      retryCount: 0
    };
    setQueue((prev) => [newQueueItem, ...prev]);
    setShowEmptyState(false);
    addToast('Accepted Solution Detected', '15. 3Sum captured from LeetCode submission.', 'info');
  };

  const handlePushAgain = (problemId: number) => {
    addToast('Git Push Initiated', `Re-pushing solution #${problemId} to origin/${settings.branch}...`, 'info');
    setTimeout(() => {
      addToast('Git Push Successful', `Solution #${problemId} pushed to GitHub repository!`, 'success');
    }, 1000);
  };

  const handleSelectProblem = (problem: Problem) => {
    setSelectedProblem(problem);
    setActiveTab('solution-detail');
  };

  const handleUpdateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const handleRetryQueueItem = (id: string) => {
    setQueue((prev) => prev.map((q) => q.id === id ? { ...q, status: 'syncing' } : q));
    addToast('Retrying Payload', 'Retrying git commit & push for queued solution...', 'info');
    setTimeout(() => {
      setQueue((prev) => prev.map((q) => q.id === id ? { ...q, status: 'pending', retryCount: q.retryCount + 1 } : q));
    }, 1200);
  };

  const handleDeleteQueueItem = (id: string) => {
    setQueue((prev) => prev.filter((q) => q.id !== id));
    addToast('Queue Item Removed', 'Removed solution item from sync queue.', 'warning');
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#090D16] text-[#F8FAFC] overflow-hidden font-sans relative selection:bg-indigo-500/30 selection:text-white">
      {/* Ambient Glassmorphic Radial Background Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] bg-violet-600/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-[140px]" />
      </div>

      {/* Top Navigation */}
      <Navbar
        settings={settings}
        activeTab={activeTab}
        onNavigate={setActiveTab}
        isSyncing={isSyncing}
        onTriggerSync={handleTriggerSync}
        showEmptyState={showEmptyState}
        onToggleEmptyState={() => setShowEmptyState(!showEmptyState)}
      />

      {/* Main Body with Sidebar + View */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onNavigate={setActiveTab}
          queueCount={queue.length}
        />

        {/* View Area */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {showEmptyState ? (
            <EmptyStateView 
              onSimulateNewAccept={handleSimulateNewAccept} 
            />
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <DashboardView
                  problems={problems}
                  pendingCount={queue.length}
                  onSelectProblem={handleSelectProblem}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'solutions' && (
                <SolutionsListView
                  problems={problems}
                  onSelectProblem={handleSelectProblem}
                />
              )}

              {activeTab === 'solution-detail' && selectedProblem && (
                <SolutionDetailsView
                  problem={selectedProblem}
                  onBack={() => setActiveTab('solutions')}
                  onPushAgain={handlePushAgain}
                />
              )}

              {activeTab === 'repository' && (
                <RepositoryView
                  settings={settings}
                  commits={commits}
                  fileTree={fileTree}
                  problems={problems}
                  onSelectProblem={handleSelectProblem}
                  onUpdateSettings={handleUpdateSettings}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'queue' && (
                <SyncQueueView
                  queue={queue}
                  isSyncing={isSyncing}
                  onRetry={handleRetryQueueItem}
                  onDelete={handleDeleteQueueItem}
                  onSyncAll={handleTriggerSync}
                  onClearQueue={() => setQueue([])}
                  onSimulateNewAccept={handleSimulateNewAccept}
                />
              )}

              {activeTab === 'statistics' && (
                <StatisticsView problems={problems} />
              )}

              {activeTab === 'ai-insights' && (
                <AIInsightsView 
                  problems={problems} 
                  onSelectProblem={handleSelectProblem}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsView
                  settings={settings}
                  onSaveSettings={handleUpdateSettings}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Floating Bottom-Right Notifications */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}

export default App;
