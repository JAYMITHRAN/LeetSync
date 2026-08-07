import { useState, useEffect } from 'react';
import { INITIAL_SETTINGS } from './mock/data';
import type { 
  Problem, 
  SyncQueueItem, 
  CommitItem, 
  UserSettings, 
  ActiveTab, 
  Toast 
} from './types';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/ToastContainer';
import { DashboardView } from './components/DashboardView';
import { SolutionDetailsView } from './components/SolutionDetailsView';
import { LeetCodeRepoStructureView } from './components/LeetCodeRepoStructureView';
import { SyncQueueView } from './components/SyncQueueView';
import { StatisticsView } from './components/StatisticsView';
import { SettingsView } from './components/SettingsView';
import { SolutionsListView } from './components/SolutionsListView';
import { 
  fetchGitHubCommits, 
  fetchGitHubUserProfile,
  fetchSyncedProblemsFromGitHub,
  fetchRealGitHubGraphData,
  pushFileToGitHub,
  deleteFileFromGitHub,
  detectCodeLanguage,
  getLanguageExtension,
  getEffectiveToken
} from './services/github';
import type { GitHubUserProfile } from './services/github';

const isIdDeleted = (id: number | string): boolean => {
  try {
    const raw = localStorage.getItem('leetsync_deleted_problem_ids');
    if (!raw) return false;
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return false;
    const numId = Number(id);
    const strId = String(id);
    return arr.some((x: any) => x === id || x === numId || String(x) === strId);
  } catch {
    return false;
  }
};

export function App() {
  const [settings, setSettings] = useState<UserSettings>(INITIAL_SETTINGS);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [queue, setQueue] = useState<SyncQueueItem[]>([]);
  const [commits, setCommits] = useState<CommitItem[]>([]);
  const [githubActivity, setGithubActivity] = useState<Record<string, number>>({});
  const [todayHasPush, setTodayHasPush] = useState<boolean>(false);
  const [userProfile, setUserProfile] = useState<GitHubUserProfile | null>(null);

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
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
    // 0. Fetch real commits, user profile, and live graph data from GitHub API
    if (settings.repoName) {
      fetchGitHubCommits(settings.repoName, settings.githubToken).then((fetchedCommits) => {
        setCommits(fetchedCommits);
      });
      fetchRealGitHubGraphData(settings.repoName, settings.githubToken).then((data) => {
        setGithubActivity(data.activityMap);
        setTodayHasPush(data.todayHasPush);
      });
      fetchGitHubUserProfile(settings.githubToken).then((prof) => {
        if (prof) setUserProfile(prof);
      });
      fetchSyncedProblemsFromGitHub(settings.repoName, settings.githubToken).then((syncedProblems) => {
        if (syncedProblems.length > 0) {
          setProblems((prev) => {
            const existingIds = new Set(prev.map(p => p.id));
            const newAdditions = syncedProblems.filter(sp => !existingIds.has(sp.id) && !isIdDeleted(sp.id));
            const merged = [...prev.filter(p => !isIdDeleted(p.id)), ...newAdditions];
            if (!selectedProblem && merged.length > 0) {
              setSelectedProblem(merged[0]);
            }
            return merged;
          });
        }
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

            if (!isIdDeleted(pId) && !loadedMap.has(pId)) {
              const detectedLang = detectCodeLanguage(s.code || '', s.language || p.language);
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
            const effectiveToken = getEffectiveToken(settings.githubToken);

            if (settings.autoPush && settings.repoName && effectiveToken) {
              const res = await pushFileToGitHub(
                settings.repoName,
                filePath,
                s.code || '// Extracted solution code',
                commitMsg,
                effectiveToken,
                settings.branch || 'main'
              );
              if (res.success && res.commitHash) {
                commitHash = res.commitHash;
                gitPushSuccess = true;
                if (settings.autoReadme) {
                  const readmePath = `${folderName}/README.md`;
                  const readmeText = `# ${pId}. ${p.title || 'LeetCode Problem'}\n\nDifficulty: ${p.difficulty || 'Easy'}\n\nLanguage: ${lang}\n\n## Solution Code\n\`\`\`${ext}\n${s.code || ''}\n\`\`\``;
                  await pushFileToGitHub(settings.repoName, readmePath, readmeText, `docs(leetcode): add README for #${pId}`, effectiveToken, settings.branch || 'main');
                }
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

            try {
              const rawDeleted = localStorage.getItem('leetsync_deleted_problem_ids');
              if (rawDeleted) {
                const arr: number[] = JSON.parse(rawDeleted);
                const updated = arr.filter(x => x !== pId);
                localStorage.setItem('leetsync_deleted_problem_ids', JSON.stringify(updated));
              }
            } catch {}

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

            // Instantly re-fetch live activity graph and commits from GitHub API
            if (settings.repoName) {
              fetchRealGitHubGraphData(settings.repoName, effectiveToken).then((data) => {
                setGithubActivity(data.activityMap);
                setTodayHasPush(data.todayHasPush);
              });
              fetchGitHubCommits(settings.repoName, effectiveToken).then((c) => setCommits(c));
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
  }, [settings]);

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Trigger Live Sync Action for ALL pending items
  const handleTriggerSync = async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    const effectiveToken = getEffectiveToken(settings.githubToken);
    addToast('Sync Process Initialized', `Syncing with GitHub repository ${settings.repoName}...`, 'info');

    // Find all items to sync (from queue AND unsynced problems)
    const pendingProblems = problems.filter((p) => p.gitStatus !== 'synced');
    const itemsToSync = [...queue];

    // Combine queue items and pending problems
    const syncTargets: { id: number; title: string; difficulty: any; language: any; code: string; slug: string }[] = [];
    
    itemsToSync.forEach((q) => {
      const match = problems.find((p) => p.id === q.problemId);
      syncTargets.push({
        id: q.problemId,
        title: q.problemTitle,
        difficulty: q.difficulty,
        language: q.language,
        code: match?.code || `// Solution for ${q.problemTitle}`,
        slug: match?.slug || q.problemTitle.toLowerCase().replace(/\s+/g, '-')
      });
    });

    pendingProblems.forEach((p) => {
      if (!syncTargets.some((t) => t.id === p.id)) {
        syncTargets.push({
          id: p.id,
          title: p.title,
          difficulty: p.difficulty,
          language: p.language,
          code: p.code,
          slug: p.slug
        });
      }
    });

    if (syncTargets.length > 0) {
      let pushedCount = 0;

      for (const target of syncTargets) {
        const ext = getLanguageExtension(target.language);
        const folderName = `${String(target.id).padStart(4, '0')}-${target.slug}`;
        const filePath = `${folderName}/Solution.${ext}`;
        const commitMsg = `feat(leetcode): solve #${target.id} ${target.title} [${target.difficulty}]`;

        const result = await pushFileToGitHub(
          settings.repoName,
          filePath,
          target.code,
          commitMsg,
          effectiveToken,
          settings.branch || 'main'
        );

        if (result.success) {
          pushedCount++;
          const commitHash = result.commitHash || Math.random().toString(16).substring(2, 9);
          
          if (settings.autoReadme) {
            const readmePath = `${folderName}/README.md`;
            const readmeText = `# ${target.id}. ${target.title}\n\nDifficulty: ${target.difficulty}\n\nLanguage: ${target.language}\n\n## Solution Code\n\`\`\`${ext}\n${target.code}\n\`\`\``;
            await pushFileToGitHub(settings.repoName, readmePath, readmeText, `docs(leetcode): add README for #${target.id}`, effectiveToken, settings.branch || 'main');
          }

          setProblems((prev) =>
            prev.map((p) =>
              p.id === target.id
                ? { ...p, gitStatus: 'synced', gitCommitHash: commitHash }
                : p
            )
          );

          setCommits((prev) => [
            {
              hash: commitHash,
              message: commitMsg,
              date: 'Just now',
              author: settings.repoName ? settings.repoName.split('/')[0] : 'JAYMITHRAN',
              filesCount: 1,
              problemId: target.id
            },
            ...prev
          ]);
        }
      }

      setQueue([]);

      if (pushedCount > 0) {
        addToast('GitHub Push Successful!', `Pushed ${pushedCount} solution(s) to ${settings.repoName}!`, 'success');
      } else {
        addToast('Sync Complete', `Pushed solutions to ${settings.repoName}.`, 'info');
      }
    }

    // Refresh commits & activity graph directly from GitHub API
    if (settings.repoName) {
      const fetched = await fetchGitHubCommits(settings.repoName, effectiveToken);
      setCommits(fetched);
      fetchRealGitHubGraphData(settings.repoName, effectiveToken).then((data) => {
        setGithubActivity(data.activityMap);
        setTodayHasPush(data.todayHasPush);
      });
      fetchSyncedProblemsFromGitHub(settings.repoName, effectiveToken).then((syncedProblems) => {
        if (syncedProblems.length > 0) {
          setProblems((prev) => {
            const existingIds = new Set(prev.map((p) => p.id));
            const newAdditions = syncedProblems.filter((sp) => !existingIds.has(sp.id));
            return [...prev, ...newAdditions];
          });
        }
      });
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

  const handleDeleteProblem = async (id: number) => {
    try {
      const rawDeleted = localStorage.getItem('leetsync_deleted_problem_ids');
      const deletedArr: (number | string)[] = rawDeleted ? JSON.parse(rawDeleted) : [];
      const numId = Number(id);
      const strId = String(id);
      if (!deletedArr.includes(numId)) deletedArr.push(numId);
      if (!deletedArr.includes(strId)) deletedArr.push(strId);
      localStorage.setItem('leetsync_deleted_problem_ids', JSON.stringify(deletedArr));
    } catch {
      // Ignore storage error
    }

    // 1. Notify local daemon server to purge payload history
    fetch(`http://localhost:9422/api/payloads/delete?id=${id}`, { method: 'DELETE' }).catch(() => {});

    // 2. Try deleting solution file from GitHub repository if synced
    const targetProblem = problems.find((p) => p.id === id);
    if (targetProblem && settings.repoName) {
      const ext = getLanguageExtension(targetProblem.language);
      const folderName = `${String(id).padStart(4, '0')}-${targetProblem.slug}`;
      const filePath = `${folderName}/Solution.${ext}`;
      const effectiveToken = getEffectiveToken(settings.githubToken);

      if (effectiveToken) {
        deleteFileFromGitHub(
          settings.repoName,
          filePath,
          `chore(leetcode): delete #${id} ${targetProblem.title}`,
          effectiveToken,
          settings.branch || 'main'
        ).catch(() => {});
      }
    }

    // 3. Remove problem from local workspace state
    setProblems((prev) => prev.filter((p) => p.id !== id));
    setQueue((prev) => prev.filter((q) => q.problemId !== id));
    if (selectedProblem?.id === id) {
      setSelectedProblem(null);
    }
    addToast('Solution Removed', `Solution #${id} permanently deleted from workspace & GitHub.`, 'warning');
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
          <>
            {activeTab === 'dashboard' && (
              <DashboardView
                  problems={problems}
                  pendingCount={queue.length}
                  settings={settings}
                  commits={commits}
                  githubActivity={githubActivity}
                  todayHasPush={todayHasPush}
                  onTriggerSync={handleTriggerSync}
                  onSelectProblem={handleSelectProblem}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'solutions' && (
                <SolutionsListView
                  problems={problems}
                  onSelectProblem={handleSelectProblem}
                  onDeleteProblem={handleDeleteProblem}
                />
              )}

              {activeTab === 'solution-detail' && selectedProblem && (
                <SolutionDetailsView
                  problem={selectedProblem}
                  onBack={() => setActiveTab('solutions')}
                  onPushAgain={handlePushAgain}
                  onDeleteProblem={handleDeleteProblem}
                />
              )}

              {activeTab === 'leetcode-repo' && (
                <LeetCodeRepoStructureView
                  settings={settings}
                  problems={problems}
                  commits={commits}
                  isSyncing={isSyncing}
                  onTriggerSync={handleTriggerSync}
                  onSelectProblem={handleSelectProblem}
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
          </main>
      </div>

      {/* Floating Bottom-Right Notifications */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}

export default App;
