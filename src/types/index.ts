export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type SyncStatus = 'synced' | 'pending' | 'syncing' | 'failed';

export type Language = 'python' | 'cpp' | 'typescript' | 'rust' | 'java' | 'go' | 'sql';

export interface Problem {
  id: number;
  title: string;
  slug: string;
  difficulty: Difficulty;
  tags: string[];
  runtime: string;
  runtimePercentile: number;
  memory: string;
  memoryPercentile: number;
  language: Language;
  code: string;
  readmeContent: string;
  aiExplanation: string;
  submissionTime: string;
  gitStatus: SyncStatus;
  gitCommitHash?: string;
  gitBranch?: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface SyncQueueItem {
  id: string;
  problemId: number;
  problemTitle: string;
  difficulty: Difficulty;
  language: Language;
  timestamp: string;
  status: SyncStatus;
  errorMessage?: string;
  retryCount: number;
  error?: string;
}

export interface CommitItem {
  hash: string;
  message: string;
  date: string;
  author: string;
  filesCount: number;
  problemId: number;
}

export interface FileTreeNode {
  name: string;
  type: 'folder' | 'file';
  path: string;
  children?: FileTreeNode[];
  problemId?: number;
  language?: Language;
}

export interface Toast {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: string;
}

export type ActiveTab = 
  | 'dashboard'
  | 'solutions'
  | 'solution-detail'
  | 'repository'
  | 'queue'
  | 'statistics'
  | 'ai-insights'
  | 'settings';

export interface UserSettings {
  repoName: string;
  localPath: string;
  branch: string;
  githubToken: string;
  autoPush: boolean;
  autoReadme: boolean;
  autoAiExplanation: boolean;
  commitTemplate: string;
  theme: 'dark' | 'light' | 'system';
  extensionConnected: boolean;
  extensionVersion: string;
  extensionPort: number;
}
