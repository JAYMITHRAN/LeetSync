export interface GitHubRepoInfo {
  name: string;
  fullName: string;
  defaultBranch: string;
  isEmpty: boolean;
}

export interface GitHubCommit {
  hash: string;
  message: string;
  date: string;
  author: string;
  filesCount: number;
  problemId: number;
}

export interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  publicRepos: number;
}

/**
 * Fetch User Profile Info from GitHub API
 */
export async function fetchGitHubUserProfile(token: string): Promise<GitHubUserProfile | null> {
  try {
    const res = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${token}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (!res.ok) return null;
    const data = await res.json();
    return {
      login: data.login,
      name: data.name || data.login,
      avatarUrl: data.avatar_url,
      publicRepos: data.public_repos || 0
    };
  } catch (err) {
    console.error('Error fetching GitHub user profile:', err);
    return null;
  }
}

/**
 * Fetch Repository Details from GitHub API
 */
export async function fetchGitHubRepoDetails(repoName: string, token: string): Promise<GitHubRepoInfo | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repoName}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (!res.ok) return null;
    const data = await res.json();
    return {
      name: data.name,
      fullName: data.full_name,
      defaultBranch: data.default_branch || 'main',
      isEmpty: false
    };
  } catch (err) {
    console.error('Error fetching GitHub repo details:', err);
    return null;
  }
}

/**
 * Fetch Commits List from GitHub API
 */
export async function fetchGitHubCommits(repoName: string, token: string): Promise<GitHubCommit[]> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repoName}/commits`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];

    return data.map((item: any) => ({
      hash: item.sha ? item.sha.substring(0, 7) : 'head',
      message: item.commit?.message || 'Update solution',
      date: item.commit?.author?.date ? new Date(item.commit.author.date).toLocaleString() : 'Recently',
      author: item.commit?.author?.name || 'JAYMITHRAN',
      filesCount: 1,
      problemId: 0
    }));
  } catch (err) {
    console.error('Error fetching GitHub commits:', err);
    return [];
  }
}

/**
 * Push File directly to GitHub via Contents API (PUT /repos/{owner}/{repo}/contents/{path})
 */
export async function pushFileToGitHub(
  repoName: string,
  filePath: string,
  content: string,
  commitMessage: string,
  token: string,
  branch: string = 'main'
): Promise<{ success: boolean; commitHash?: string; error?: string }> {
  try {
    // 1. Get existing file sha if it exists
    let sha: string | undefined = undefined;
    const getRes = await fetch(`https://api.github.com/repos/${repoName}/contents/${filePath}?ref=${branch}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (getRes.ok) {
      const fileData = await getRes.json();
      sha = fileData.sha;
    }

    // 2. Base64 encode content
    const encoder = new TextEncoder();
    const bytes = encoder.encode(content);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64Content = btoa(binary);

    // 3. PUT file
    const putRes = await fetch(`https://api.github.com/repos/${repoName}/contents/${filePath}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'LeetSync'
      },
      body: JSON.stringify({
        message: commitMessage,
        content: base64Content,
        branch,
        ...(sha ? { sha } : {})
      })
    });

    const putData = await putRes.json();
    if (!putRes.ok) {
      return { success: false, error: putData.message || 'Failed to push file to GitHub' };
    }

    return {
      success: true,
      commitHash: putData.commit?.sha ? putData.commit.sha.substring(0, 7) : 'pushed'
    };
  } catch (err: any) {
    return { success: false, error: err.message || 'Network error pushing to GitHub' };
  }
}

/**
 * Format language string into standard display name (e.g. Python3, C++, Java)
 */
export function formatLanguageName(language: string = ''): string {
  const lang = language.toLowerCase().trim();
  if (lang.includes('python3') || lang.includes('python') || lang === 'py') return 'Python3';
  if (lang.includes('cpp') || lang.includes('c++')) return 'C++';
  if (lang.includes('java') && !lang.includes('script')) return 'Java';
  if (lang.includes('typescript') || lang === 'ts') return 'TypeScript';
  if (lang.includes('javascript') || lang === 'js') return 'JavaScript';
  if (lang.includes('golang') || lang === 'go') return 'Go';
  if (lang.includes('rust') || lang === 'rs') return 'Rust';
  if (lang.includes('csharp') || lang.includes('c#') || lang === 'cs') return 'C#';
  if (lang.includes('sql') || lang.includes('mysql') || lang.includes('postgresql')) return 'SQL';
  if (lang.includes('ruby') || lang === 'rb') return 'Ruby';
  if (lang.includes('swift')) return 'Swift';
  if (lang.includes('kotlin') || lang === 'kt') return 'Kotlin';
  if (lang === 'c') return 'C';
  return language || 'Python3';
}

/**
 * Clean non-breaking spaces (\u00a0) and format raw extracted code strings
 */
export function cleanCodeString(code: string = ''): string {
  if (!code) return '';
  // 1. Replace non-breaking space \u00a0 (ASCII 160) with standard space ' '
  let clean = code.replace(/\u00a0/g, ' ').replace(/\r\n/g, '\n');
  
  // 2. Format Python newlines after colons and statements
  if (clean.includes('def ') || clean.includes('class ')) {
    clean = clean
      .replace(/:\s*([a-zA-Z_]\w*\s*=)/g, ':\n        $1')
      .replace(/:\s*(for\s+|if\s+|while\s+|return\s+)/g, ':\n        $1')
      .replace(/([^\n])\s{4,}(for\s+|if\s+|while\s+|return\s+|continue|break)/g, '$1\n        $2')
      .replace(/([^\n])\s{4,}([a-zA-Z_]\w*\s*=|\w+\s*\+=)/g, '$1\n        $2');
  }
  return clean.trim();
}

/**
 * Detect language from source code if metadata fallback is inaccurate
 */
export function detectCodeLanguage(code: string = '', fallbackLang: string = 'Python3'): string {
  const clean = cleanCodeString(code);
  if (clean.includes('def ') || clean.includes('self,') || clean.includes('import ') || clean.includes('List[int]')) {
    return 'Python3';
  }
  if (clean.includes('class Solution') && (clean.includes('public:') || clean.includes('#include') || clean.includes('vector<'))) {
    return 'C++';
  }
  if (clean.includes('public class Solution') || clean.includes('System.out.println')) {
    return 'Java';
  }
  if (clean.includes('function') || clean.includes('const ') || clean.includes('let ')) {
    return 'JavaScript';
  }
  return formatLanguageName(fallbackLang);
}

/**
 * Map LeetCode programming language strings to standard file extensions
 */
export function getLanguageExtension(language: string = ''): string {
  const lang = language.toLowerCase().trim();
  if (lang.includes('cpp') || lang.includes('c++')) return 'cpp';
  if (lang.includes('python3') || lang.includes('python') || lang.includes('py')) return 'py';
  if (lang.includes('typescript') || lang === 'ts') return 'ts';
  if (lang.includes('javascript') || lang === 'js') return 'js';
  if (lang.includes('java')) return 'java';
  if (lang.includes('csharp') || lang.includes('c#') || lang === 'cs') return 'cs';
  if (lang.includes('golang') || lang === 'go') return 'go';
  if (lang.includes('rust') || lang === 'rs') return 'rs';
  if (lang.includes('swift')) return 'swift';
  if (lang.includes('kotlin') || lang === 'kt') return 'kt';
  if (lang.includes('sql') || lang.includes('mysql') || lang.includes('postgresql')) return 'sql';
  if (lang.includes('ruby') || lang === 'rb') return 'rb';
  if (lang.includes('php')) return 'php';
  if (lang.includes('scala')) return 'scala';
  if (lang.includes('shell') || lang.includes('bash')) return 'sh';
  if (lang === 'c') return 'c';

  return 'py'; // default fallback
}

/**
 * Fetch Live User Activity Events from GitHub User API
 */
export async function fetchGitHubUserEvents(username: string, token: string): Promise<Record<string, number>> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}/events`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (!res.ok) return {};
    const events = await res.json();
    if (!Array.isArray(events)) return {};

    const activityMap: Record<string, number> = {};
    for (const ev of events) {
      if (ev.created_at) {
        const dateKey = ev.created_at.split('T')[0];
        activityMap[dateKey] = (activityMap[dateKey] || 0) + 1;
      }
    }
    return activityMap;
  } catch (err) {
    console.error('Error fetching GitHub user events:', err);
    return {};
  }
}

