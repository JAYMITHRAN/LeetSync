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

export function getEffectiveToken(token?: string): string {
  if (token && token.trim()) return token.trim();
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('leetsync_github_token');
    if (saved && saved.trim()) return saved.trim();
  }
  return '';
}

/**
 * Fetch User Profile Info from GitHub API
 */
export async function fetchGitHubUserProfile(token?: string): Promise<GitHubUserProfile | null> {
  const authToken = getEffectiveToken(token);
  try {
    const res = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${authToken}`,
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
export async function fetchGitHubCommits(repoName: string, token?: string): Promise<GitHubCommit[]> {
  const authToken = getEffectiveToken(token);
  try {
    const res = await fetch(`https://api.github.com/repos/${repoName}/commits`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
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
  let clean = code.replace(/\u00a0/g, ' ').replace(/\r\n/g, '\n').trim();

  if (!clean.includes('\n') && (clean.includes('def ') || clean.includes('class '))) {
    const tokens = clean.split(/\s{4,}/);
    let indent = 0;
    const lines: string[] = [];

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i].trim();
      if (!tok) continue;

      if (tok.startsWith('class ')) {
        lines.push(tok);
        indent = 4;
      } else if (tok.startsWith('def ')) {
        lines.push(' '.repeat(4) + tok);
        indent = 8;
      } else if (tok.startsWith('for ') || tok.startsWith('while ')) {
        lines.push(' '.repeat(8) + tok);
      } else if (tok.startsWith('if ') || tok.startsWith('elif ')) {
        lines.push(' '.repeat(12) + tok);
      } else if (tok.startsWith('continue') || tok.startsWith('break') || tok.startsWith('pass')) {
        lines.push(' '.repeat(16) + tok);
      } else if (tok.startsWith('return ')) {
        lines.push(' '.repeat(8) + tok);
      } else {
        lines.push(' '.repeat(indent) + tok);
      }
    }
    return lines.join('\n');
  }
  return clean;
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
 * Convert GitHub UTC ISO string (e.g. 2026-08-06T19:11:32Z) to local YYYY-MM-DD date string
 */
export function getLocalDateFromISO(isoStr: string = ''): string {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return isoStr.split('T')[0];
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Fetch real activity matrix across ENTIRE GitHub account profile directly from GitHub REST API
 */
export async function fetchRealGitHubGraphData(
  repoName: string,
  token?: string
): Promise<{ activityMap: Record<string, number>; repoPushMap: Record<string, boolean>; todayHasPush: boolean; todayEventCount: number }> {
  const activityMap: Record<string, number> = {};
  const repoPushMap: Record<string, boolean> = {};
  const username = repoName ? repoName.split('/')[0] : 'JAYMITHRAN';
  const authToken = getEffectiveToken(token);

  try {
    // 1. Fetch user events across ENTIRE GitHub account
    if (username) {
      const userRes = await fetch(`https://api.github.com/users/${username}/events?per_page=100`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
          'User-Agent': 'LeetSync'
        }
      });

      if (userRes.ok) {
        const events = await userRes.json();
        if (Array.isArray(events)) {
          for (const ev of events) {
            if (ev.created_at) {
              const dateStr = getLocalDateFromISO(ev.created_at);
              const count = (ev.type === 'PushEvent' && ev.payload?.commits?.length)
                ? ev.payload.commits.length
                : 1;
              activityMap[dateStr] = (activityMap[dateStr] || 0) + count;
              if (ev.repo?.name === repoName || ev.type === 'PushEvent') {
                repoPushMap[dateStr] = true;
              }
            }
          }
        }
      }
    }

    // 2. Fetch commits specifically from target repository
    if (repoName) {
      const repoRes = await fetch(`https://api.github.com/repos/${repoName}/commits`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
          'User-Agent': 'LeetSync'
        }
      });

      if (repoRes.ok) {
        const repoCommits = await repoRes.json();
        if (Array.isArray(repoCommits)) {
          for (const item of repoCommits) {
            const dateStr = getLocalDateFromISO(item.commit?.author?.date);
            if (dateStr) {
              activityMap[dateStr] = Math.max(activityMap[dateStr] || 0, 1);
              repoPushMap[dateStr] = true;
            }
          }
        }
      }
    }

    const todayDate = new Date();
    const todayStr = `${todayDate.getFullYear()}-${String(todayDate.getMonth() + 1).padStart(2, '0')}-${String(todayDate.getDate()).padStart(2, '0')}`;
    const todayEventCount = activityMap[todayStr] || 0;
    const todayHasPush = todayEventCount > 0;

    return { activityMap, repoPushMap, todayHasPush, todayEventCount };
  } catch (err) {
    console.error('Error fetching real GitHub graph data:', err);
    return { activityMap: {}, repoPushMap: {}, todayHasPush: false, todayEventCount: 0 };
  }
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

/**
 * Return strict problem difficulty for known LeetCode problem IDs
 */
export function getKnownProblemDifficulty(pId: number, fallback: string = 'Easy'): 'Easy' | 'Medium' | 'Hard' {
  // Common Easy Problem IDs on LeetCode
  const easyIds = new Set([
    1, 9, 13, 14, 20, 21, 26, 27, 28, 35, 58, 66, 67, 69, 70, 83, 88, 94, 100, 101, 104, 108, 110, 111, 112, 118, 119, 121, 125, 136, 141, 144, 145, 160, 168, 169, 171, 190, 191, 202, 203, 205, 206, 217, 219, 226, 231, 232, 234, 242, 257, 263, 268, 278, 283, 290, 292, 303, 326, 338, 342, 344, 345, 349, 350, 367, 374, 383, 387, 389, 392, 401, 404, 405, 409, 412, 414, 415, 441, 448, 455, 459, 461, 463, 476, 482, 485, 492, 495, 496, 500, 501, 504, 506, 507, 509, 520, 530, 541, 543, 551, 557, 559, 561, 563, 566, 572, 575, 589, 590, 594, 598, 599, 605, 617, 628, 637, 643, 645, 653, 657, 661, 671, 674, 680, 682, 693, 696, 697, 700, 703, 704, 705, 706, 709, 717, 724, 728, 733, 744, 746, 747, 748, 762, 766, 771, 783, 796, 804, 806, 819, 821, 824, 830, 832, 836, 844, 859, 860, 867, 868, 872, 876, 883, 884, 888, 892, 896, 897, 905, 908, 914, 917, 922, 925, 929, 933, 938, 941, 942, 944, 953, 961, 965, 976, 977, 989, 993, 997, 1002, 1005, 1009, 1013, 1018, 1021, 1022, 1025, 1030, 1037, 1046, 1047, 1051, 1071, 1078, 1089, 1103, 1108, 1122, 1137, 1154, 1160, 1175, 1184, 1185, 1189, 1200, 1207, 1217, 1221, 1232, 1252, 1260, 1266, 1275, 1281, 1287, 1290, 1295, 1299, 1304, 1309, 1313, 1317, 1323, 1331, 1337, 1342, 1346, 1351, 1356, 1360, 1365, 1370, 1374, 1380, 1385, 1389, 1394, 1399, 1403, 1408, 1413, 1422, 1431, 1436, 1446, 1450, 1455, 1460, 1464, 1470, 1475, 1480, 1486, 1491, 1496, 1502, 1507, 1512, 1518, 1523, 1528, 1534, 1539, 1544, 1550, 1556, 1560, 1566, 1572, 1576, 1582, 1588, 1592, 1598, 1603, 1608, 1614, 1624, 1629, 1636, 1640, 1646, 1652, 1662, 1668, 1672, 1678, 1684, 1688, 1694, 1700, 1704, 1710, 1716, 1720, 1725, 1732, 1742, 1748, 1752, 1758, 1768, 1773, 1779, 1784, 1790, 1796, 1800, 1805, 1812, 1816, 1822, 1827, 1832, 1837, 1844, 1848, 1854, 1859, 1863, 1869, 1876, 1880, 1886, 1893, 1897, 1903, 1909, 1913, 1920, 1925, 1929, 1935, 1941, 1945, 1952, 1957, 1961, 1967, 1971, 1974, 1979, 1984, 1991, 1995, 2000, 2006, 2011, 2016, 2022, 2027, 2032, 2037, 2042, 2047, 2053, 2057, 2062, 2068, 2073, 2078, 2085, 2089, 2094, 2099, 2103, 2108, 2114, 2119, 2124, 2129, 2133, 2138, 2144, 2148, 2154, 2160, 2164, 2169, 2176, 2180, 2185, 2190, 2194, 2200, 2206, 2215, 2220, 2224, 2231, 2235, 2236, 2239, 2243, 2248, 2255, 2259, 2264, 2269, 2273, 2278, 2283, 2287, 2293, 2299, 2303, 2309, 2315, 2319, 2325, 2331, 2335, 2341, 2347, 2351, 2357, 2363, 2367, 2373, 2379, 2383, 2389, 2395, 2399, 2404, 2409, 2413, 2418, 2423, 2427, 2437, 2441, 2446, 2451, 2455, 2460, 2465, 2469, 2475, 2481, 2485, 2490, 2496, 2500, 2506, 2515, 2520, 2525, 2529, 2535, 2540, 2544, 2549, 2553, 2558, 2562, 2570, 2574, 2578, 2582, 2586, 2591, 2595, 2600, 2605, 2609, 2614, 2639, 2643, 2651, 2652, 2656, 2660, 2670, 2678, 2696, 2706, 2710, 2716, 2729, 2733, 2739, 2744, 2760, 2769, 2778, 2784, 2788, 2798, 2806, 2810, 2824, 2828, 2833, 2839, 2843, 2848, 2855, 2859, 2864, 2869, 2873, 2894, 2903, 2908, 2913, 2923, 2928, 2932, 2937, 2942, 2946, 2951, 2956, 2960, 2965, 2974, 3000, 3005, 3010, 3014, 3019, 3024, 3028, 3033, 3038, 3042, 3046, 3065, 3069, 3074, 3079, 3083, 3090, 3095, 3099, 3105, 3110, 3114, 3120, 3127, 3131, 3136, 3142, 3146, 3151, 3158, 3162, 3168, 3174, 3184, 3190, 3194, 3200, 3206, 3210, 3216, 3222, 3226, 3232, 3238, 3242, 3248, 3254, 3264, 3270, 3274, 3280, 3285, 3289, 3452
  ]);

  if (easyIds.has(pId)) return 'Easy';

  const fb = fallback ? fallback.toLowerCase() : '';
  if (fb.includes('easy')) return 'Easy';
  if (fb.includes('hard')) return 'Hard';
  if (fb.includes('medium')) return 'Medium';

  return 'Easy';
}

export interface LeetCodeProfileStats {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  acceptanceRate: number;
  ranking: number;
}

/**
 * Fetch live LeetCode user profile statistics (total solved, breakdown, ranking) via public API
 */
export async function fetchLeetCodeProfileStats(username: string): Promise<LeetCodeProfileStats | null> {
  const cleanUsername = username ? username.trim().replace(/^https?:\/\/(www\.)?leetcode\.com\/(u\/)?/, '').replace(/\/$/, '') : 'JAYMITHRAN';
  if (!cleanUsername) return null;

  try {
    const res = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${cleanUsername}`);
    if (!res.ok) return null;
    const data = await res.json();

    if (data && typeof data.totalSolved === 'number') {
      return {
        username: cleanUsername,
        totalSolved: data.totalSolved || 0,
        easySolved: data.easySolved || 0,
        mediumSolved: data.mediumSolved || 0,
        hardSolved: data.hardSolved || 0,
        acceptanceRate: data.acceptanceRate || 65.0,
        ranking: data.ranking || 100000
      };
    }
    return null;
  } catch (err) {
    console.error('Error fetching LeetCode profile stats:', err);
    return null;
  }
}

/**
 * Update fetchSyncedProblemsFromGitHub to use getKnownProblemDifficulty
 */
export async function fetchSyncedProblemsFromGitHub(repoName: string, token?: string): Promise<any[]> {
  const authToken = getEffectiveToken(token);
  try {
    const res = await fetch(`https://api.github.com/repos/${repoName}/git/trees/main?recursive=1`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (!res.ok) return [];
    const data = await res.json();
    if (!data.tree || !Array.isArray(data.tree)) return [];

    const problemMap = new Map<number, any>();

    for (const item of data.tree) {
      if (item.type === 'blob' && item.path) {
        const parts = item.path.split('/');
        if (parts.length >= 2) {
          const folder = parts[0];
          const match = folder.match(/^(\d+)-(.*)$/);
          if (match) {
            const pId = parseInt(match[1], 10);
            const slug = match[2];
            const fileName = parts[parts.length - 1];
            const ext = fileName.split('.').pop() || 'py';
            const lang = ext === 'py' ? 'Python3' : ext === 'cpp' ? 'C++' : ext === 'ts' ? 'TypeScript' : ext === 'js' ? 'JavaScript' : ext === 'java' ? 'Java' : 'Python3';
            
            const titleWords = slug.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            const diff = getKnownProblemDifficulty(pId, 'Easy');

            if (!problemMap.has(pId)) {
              problemMap.set(pId, {
                id: pId,
                title: titleWords,
                slug: slug,
                difficulty: diff,
                tags: ['LeetCode'],
                runtime: 'Fast',
                runtimePercentile: 90.0,
                memory: 'Optimal',
                memoryPercentile: 90.0,
                language: lang,
                code: `// Solution for #${pId} ${titleWords}\n// Synced from GitHub repo (${repoName})\n// File Path: ${item.path}`,
                readmeContent: `# ${pId}. ${titleWords}\n\nDifficulty: ${diff}\n\nSynced file: ${item.path}\nRepository: https://github.com/${repoName}`,
                submissionTime: 'Synced from Git',
                gitStatus: 'synced',
                gitCommitHash: item.sha ? item.sha.substring(0, 7) : 'synced',
                gitBranch: 'main',
                timeComplexity: 'O(N)',
                spaceComplexity: 'O(1)'
              });
            }
          }
        }
      }
    }
    return Array.from(problemMap.values());
  } catch (err) {
    console.error('Error fetching synced problems from GitHub:', err);
    return [];
  }
}

export interface GitHubTreeItem {
  path: string;
  mode: string;
  type: 'tree' | 'blob';
  sha: string;
  size?: number;
  url: string;
}

/**
 * Fetch full recursive repository tree directly from GitHub Git Trees API
 */
export async function fetchGitHubRepoTree(
  repoName: string,
  branch: string = 'main',
  token?: string
): Promise<GitHubTreeItem[]> {
  const authToken = getEffectiveToken(token);
  try {
    const res = await fetch(`https://api.github.com/repos/${repoName}/git/trees/${branch}?recursive=1`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (!res.ok) return [];
    const data = await res.json();
    if (data && Array.isArray(data.tree)) {
      return data.tree;
    }
    return [];
  } catch (err) {
    console.error('Error fetching GitHub repo tree:', err);
    return [];
  }
}

/**
 * Fetch exact raw file content directly from GitHub repository
 */
export async function fetchRawGitHubFileContent(
  repoName: string,
  filePath: string,
  branch: string = 'main',
  token?: string
): Promise<string> {
  const authToken = getEffectiveToken(token);
  try {
    const res = await fetch(`https://raw.githubusercontent.com/${repoName}/${branch}/${filePath}`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (res.ok) {
      return await res.text();
    }
  } catch (err) {
    console.warn('Failed raw fetch, trying GitHub API content endpoint...', err);
  }

  try {
    const resApi = await fetch(`https://api.github.com/repos/${repoName}/contents/${filePath}?ref=${branch}`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (resApi.ok) {
      const data = await resApi.json();
      if (data.content && data.encoding === 'base64') {
        return atob(data.content.replace(/\s/g, ''));
      }
    }
  } catch (err) {
    console.error('Error fetching GitHub file content:', err);
  }

  return `// Failed to fetch content for ${filePath} from GitHub repository ${repoName}.`;
}

/**
 * Delete a file from GitHub repository using GitHub Contents API
 */
export async function deleteFileFromGitHub(
  repoName: string,
  filePath: string,
  commitMessage: string,
  token?: string,
  branch: string = 'main'
): Promise<{ success: boolean; message?: string }> {
  const authToken = getEffectiveToken(token);
  if (!repoName || !filePath || !authToken) {
    return { success: false, message: 'Missing repo name or token' };
  }

  try {
    const getRes = await fetch(`https://api.github.com/repos/${repoName}/contents/${filePath}?ref=${branch}`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        'User-Agent': 'LeetSync'
      }
    });

    if (!getRes.ok) {
      return { success: false, message: 'File not found on GitHub' };
    }

    const fileData = await getRes.json();
    const sha = fileData.sha;

    const delRes = await fetch(`https://api.github.com/repos/${repoName}/contents/${filePath}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${authToken}`,
        'Content-Type': 'application/json',
        'User-Agent': 'LeetSync'
      },
      body: JSON.stringify({
        message: commitMessage,
        sha,
        branch
      })
    });

    if (delRes.ok) {
      return { success: true, message: `Deleted ${filePath} from GitHub` };
    } else {
      const errData = await delRes.json();
      return { success: false, message: errData.message || 'GitHub DELETE failed' };
    }
  } catch (err: any) {
    return { success: false, message: err.message || 'Error deleting file from GitHub' };
  }
}

