import type { Problem, SyncQueueItem, CommitItem, FileTreeNode, UserSettings } from '../types';

export const INITIAL_SETTINGS: UserSettings = {
  repoName: 'JAYMITHRAN/LeetCode',
  branch: 'main',
  githubToken: '',
  leetcodeUsername: 'JAYMITHRAN',
  autoPush: false,
  autoReadme: true,
  commitTemplate: 'feat(leetcode): solve #{id} - {title} [{difficulty}]',
  theme: 'dark',
  extensionConnected: true,
  extensionVersion: 'v1.0.0',
  extensionPort: 9422,
};

export const MOCK_PROBLEMS: Problem[] = [];

export const MOCK_QUEUE: SyncQueueItem[] = [];

export const MOCK_COMMITS: CommitItem[] = [];

export const MOCK_FILE_TREE: FileTreeNode = {
  name: 'LeetCode',
  path: '/',
  type: 'folder',
  children: [],
};
