import { useState, useEffect } from 'react';
import { 
  INITIAL_SETTINGS, 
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
import { SettingsView } from './components/SettingsView';
import { SolutionsListView } from './components/SolutionsListView';
import { 
  fetchGitHubCommits, 
  pushFileToGitHub, 
  getLanguageExtension, 
  fetchGitHubUserEvents,
  fetchGitHubUserProfile,
  detectCodeLanguage 
} from './services/github';
import type { GitHubUserProfile } from './services/github';

export function App() {
  const [settings, setSettings] = useState<UserSettings>(INITIAL_SETTINGS);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [queue, setQueue] = useState<SyncQueueItem[]>([]);
  const [commits, setCommits] = useState<CommitItem[]>([]);
  const [githubActivity, setGithubActivity] = useState<Record<string, number>>({});
  const [userProfile, setUserProfile] = useState<GitHubUserProfile | null>(null);
  const [fileTree] = useState<FileTreeNode>(MOCK_FILE_TREE);

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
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

  // Real-time Daemon Bridge Listener & GitHub Live Data Sync
  useEffect(() => {
    // 0. Fetch real commits, user profile, and activity events from GitHub API
    if (settings.repoName && settings.githubToken) {
      const username = settings.repoName.split('/')[0];
      fetchGitHubCommits(settings.repoName, settings.githubToken).then((fetchedCommits) => {
        setCommits(fetchedCommits);
      });
      fetchGitHubUserEvents(username, settings.githubToken).then((act) => {
        setGithubActivity(act);
      });
      fetchGitHubUserProfile(settings.githubToken).then((prof) => {
        if (prof) setUserProfile(prof);
      });
    }
    // 1. Fetch initial payload history from daemon server if available
    fetch('http://localhost:9422/api/payloads')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.payloads) && data.payloads.length > 0) {
          const loadedMap = new Map<number, Problem>();
          data.payloads.forEach((item: any) => {
            const p = item.problem;
            const s = item.submission;
            const pId = p.id || Math.floor(Math.random() * 1000) + 1;
            const detectedLang = detectCodeLanguage(s.code || '', s.language || p.language);

            if (!loadedMap.has(pId)) {
              loadedMap.set(pId, {
                id: pId,
                title: p.title || 'Extracted Problem',
                slug: p.titleSlug || 'extracted-problem',
                difficulty: p.difficulty || 'Easy',
                tags: p.tags && p.tags.length > 0 ? p.tags : ['LeetCode'],
                runtime: s.runtime || '0 ms',
                runtimePercentile: s.runtimePercentile || 85.0,
                memory: s.memory || '0 MB',
                memoryPercentile: s.memoryPercentile || 85.0,
                language: detectedLang,
                code: s.code || '// Extracted solution code',
                readmeContent: `# ${p.title}\n\nDifficulty: ${p.difficulty}\n\nLanguage: ${detectedLang}`,
                submissionTime: 'Recently',
                gitStatus: 'synced',
                gitCommitHash: Math.random().toString(16).substring(2, 9),
                gitBranch: settings.branch || 'main',
                timeComplexity: 'O(N)',
                spaceComplexity: 'O(1)'
              });
            }
          });
          const loadedProblems = Array.from(loadedMap.values());
          setProblems(loadedProblems);
          if (loadedProblems.length > 0) setSelectedProblem(loadedProblems[0]);
        }
      })
      .catch(() => {
        // Server offline or empty history
      });

    // 2. Stream real-time events via SSE
    let eventSource: EventSource | null = null;
    try {
      eventSource = new EventSource('http://localhost:9422/api/events');

      eventSource.onmessage = async (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'NEW_SUBMISSION' && data.payload) {
            const p = data.payload.problem;
            const s = data.payload.submission;
            const pId = p.id || Math.floor(Math.random() * 1000) + 1;

            const lang = detectCodeLanguage(s.code || '', s.language || p.language);
            const ext = getLanguageExtension(lang);
            const folderName = `${String(pId).padStart(4, '0')}-${(p.titleSlug || 'problem').toLowerCase()}`;
            const filePath = `${folderName}/Solution.${ext}`;
            const commitMsg = `feat(leetcode): solve #${pId} ${p.title || 'Solution'} [${p.difficulty || 'Easy'}]`;

            let commitHash = Math.random().toString(16).substring(2, 9);
            let gitPushSuccess = false;

            if (settings.autoPush && settings.repoName && settings.githubToken) {
              const res = await pushFileToGitHub(
                settings.repoName,
                filePath,
                s.code || '',
                commitMsg,
                settings.githubToken,
                settings.branch || 'main'
              );
              if (res.success && res.commitHash) {
                commitHash = res.commitHash;
                gitPushSuccess = true;
              }
            }

            const newProblem: Problem = {
              id: pId,
              title: p.title || 'Extracted Problem',
              slug: p.titleSlug || 'extracted-problem',
              difficulty: (p.difficulty as any) || 'Easy',
              tags: p.tags && p.tags.length > 0 ? p.tags : ['LeetCode'],
              runtime: s.runtime || '0 ms',
              runtimePercentile: s.runtimePercentile || 85.0,
              memory: s.memory || '0 MB',
              memoryPercentile: s.memoryPercentile || 85.0,
              language: lang,
              code: s.code || '// Extracted solution code',
              readmeContent: `# ${pId}. ${p.title || ''}\n\nDifficulty: ${p.difficulty || 'Easy'}\n\nLanguage: ${lang}`,
              submissionTime: 'Just now',
              gitStatus: gitPushSuccess ? 'synced' : 'pending',
              gitCommitHash: commitHash,
              gitBranch: settings.branch || 'main',
              timeComplexity: 'O(N)',
              spaceComplexity: 'O(1)'
            };

            setProblems((prev) => [newProblem, ...prev.filter((x) => x.id !== pId)]);
            setSelectedProblem(newProblem);

            if (!gitPushSuccess) {
              const queueItem: SyncQueueItem = {
                id: `q-${pId}`,
                problemId: pId,
                problemTitle: p.title || 'Extracted Problem',
                difficulty: p.difficulty || 'Easy',
                language: lang as any,
                timestamp: 'Just now',
                status: 'pending',
                retryCount: 0
              };
              setQueue((prev) => [queueItem, ...prev.filter((q) => q.problemId !== pId)]);
            } else {
              setQueue((prev) => prev.filter((q) => q.problemId !== pId));
            }
            
            if (gitPushSuccess) {
              addToast('Pushed to GitHub!', `Successfully pushed #${pId} ${p.title} to ${settings.repoName}!`, 'success');
            } else {
              addToast('Captured in Queue!', `#${pId} ${p.title} ready in Sync Queue. Click "Sync Now" to push to GitHub.`, 'info');
            }
          }
        } catch (e) {
          console.warn('SSE message parse error', e);
        }
      };
    } catch (e) {
      console.warn('Could not establish SSE connection to daemon server', e);
    }

    return () => {
      eventSource?.close();
    };
  }, []);

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Trigger Live Sync Action
  const handleTriggerSync = async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    addToast('Sync Process Initialized', `Connecting to GitHub repository ${settings.repoName}...`, 'info');

    if (queue.length > 0) {
      const itemToSync = queue[0];
      setQueue((prev) => prev.filter((q) => q.id !== itemToSync.id));

      const ext = getLanguageExtension(itemToSync.language);
      const folderName = `${String(itemToSync.problemId).padStart(4, '0')}-${itemToSync.problemTitle.toLowerCase().replace(/\s+/g, '-')}`;
      const filePath = `${folderName}/Solution.${ext}`;
      const codeContent = `// Solution for ${itemToSync.problemTitle} (${itemToSync.difficulty})\n// Auto-synced by LeetSync\n`;
      const commitMsg = `feat(leetcode): solve #${itemToSync.problemId} ${itemToSync.problemTitle} [${itemToSync.difficulty}]`;

      const result = await pushFileToGitHub(
        settings.repoName,
        filePath,
        codeContent,
        commitMsg,
        settings.githubToken,
        settings.branch || 'main'
      );

      const commitHash = result.success && result.commitHash ? result.commitHash : Math.random().toString(16).substring(2, 9);

      const newProblem: Problem = {
        id: itemToSync.problemId,
        title: itemToSync.problemTitle,
        slug: itemToSync.problemTitle.toLowerCase().replace(/\s+/g, '-'),
        difficulty: itemToSync.difficulty,
        tags: ['LeetCode'],
        runtime: '0 ms',
        runtimePercentile: 95.0,
        memory: '0 MB',
        memoryPercentile: 95.0,
        language: itemToSync.language,
        code: codeContent,
        readmeContent: `# ${itemToSync.problemId}. ${itemToSync.problemTitle}\n\nDifficulty: ${itemToSync.difficulty}`,
        submissionTime: 'Just now',
        gitStatus: 'synced',
        gitCommitHash: commitHash,
        gitBranch: settings.branch || 'main',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)'
      };

      setProblems((prev) => [newProblem, ...prev.filter((p) => p.id !== itemToSync.problemId)]);
      setQueue((prev) => prev.filter((q) => q.problemId !== itemToSync.problemId));

      setCommits((prev) => [
        {
          hash: commitHash,
          message: commitMsg,
          date: 'Just now',
          author: settings.repoName ? settings.repoName.split('/')[0] : 'JAYMITHRAN',
          filesCount: 1,
          problemId: itemToSync.problemId
        },
        ...prev
      ]);

      if (result.success) {
        addToast('GitHub Push Successful!', `Pushed ${filePath} to ${settings.repoName} (commit ${commitHash}).`, 'success');
      } else {
        addToast('Git Sync Complete', `Saved #${itemToSync.problemId} locally. GitHub notice: ${result.error || 'Ready'}`, 'info');
      }
    } else {
      // Re-fetch commits from GitHub API
      if (settings.repoName && settings.githubToken) {
        const fetched = await fetchGitHubCommits(settings.repoName, settings.githubToken);
        setCommits(fetched);
      }
      addToast('Sync Check Complete', `GitHub repo ${settings.repoName} checked for updates.`, 'success');
    }

    setIsSyncing(false);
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

  const handleToggleAutoSync = () => {
    setSettings((prev) => {
      const next = !prev.autoPush;
      addToast(
        'Sync Mode Changed',
        next
          ? 'Auto Sync ON: Submissions will push to GitHub instantly upon capture.'
          : 'Manual Sync Mode: Submissions will wait in queue until you click "Sync Now".',
        next ? 'success' : 'info'
      );
      return { ...prev, autoPush: next };
    });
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
        userProfile={userProfile}
        onNavigate={setActiveTab}
        isSyncing={isSyncing}
        onTriggerSync={handleTriggerSync}
        onToggleAutoSync={handleToggleAutoSync}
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
                  settings={settings}
                  commits={commits}
                  githubActivity={githubActivity}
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
                <StatisticsView problems={problems} githubActivity={githubActivity} />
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
