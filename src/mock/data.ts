import type { Problem, SyncQueueItem, CommitItem, FileTreeNode, UserSettings } from '../types';

export const INITIAL_SETTINGS: UserSettings = {
  repoName: 'alexdev/leetcode-solutions',
  localPath: 'C:\\Users\\alex\\dev\\leetcode-solutions',
  branch: 'main',
  githubToken: 'ghp_************************************',
  autoPush: true,
  autoReadme: true,
  autoAiExplanation: true,
  commitTemplate: 'feat(leetcode): solve #{id} - {title} [{difficulty}]',
  theme: 'dark',
  extensionConnected: true,
  extensionVersion: 'v1.4.2',
  extensionPort: 9422,
};

export const MOCK_PROBLEMS: Problem[] = [
  {
    id: 217,
    title: 'Contains Duplicate',
    slug: 'contains-duplicate',
    difficulty: 'Easy',
    tags: ['Array', 'Hash Table', 'Sorting'],
    runtime: '32 ms',
    runtimePercentile: 94.8,
    memory: '16.2 MB',
    memoryPercentile: 88.4,
    language: 'python',
    code: `class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        seen = set()
        for num in nums:
            if num in seen:
                return True
            seen.add(num)
        return False
`,
    readmeContent: `# 217. Contains Duplicate

## Problem Description
Given an integer array \`nums\`, return \`true\` if any value appears **at least twice** in the array, and return \`false\` if every element is distinct.

### Example 1:
\`\`\`text
Input: nums = [1,2,3,1]
Output: true
\`\`\`

### Example 2:
\`\`\`text
Input: nums = [1,2,3,4]
Output: false
\`\`\`

## Solution Approach
We maintain a Hash Set of numbers encountered while iterating through the array. 
- Time Complexity: O(N) where N is the length of nums.
- Space Complexity: O(N) to store distinct elements in the HashSet.
`,
    aiExplanation: `### AI Code Analysis & Insight

**Overview**
The HashSet approach is optimal for detecting duplicates in linear time. 

**Key Takeaways**
1. **Early Return**: Returning \`True\` as soon as a duplicate element is encountered avoids unnecessary remaining array checks.
2. **Space vs Time Trade-off**: We trade $O(N)$ extra memory for $O(N)$ lookup performance rather than sorting in $O(N \\log N)$ time.
`,
    submissionTime: '10 minutes ago',
    gitStatus: 'synced',
    gitCommitHash: 'a7b8c9d',
    gitBranch: 'main',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)'
  },
  {
    id: 1,
    title: 'Two Sum',
    slug: 'two-sum',
    difficulty: 'Easy',
    tags: ['Array', 'Hash Table'],
    runtime: '45 ms',
    runtimePercentile: 91.2,
    memory: '17.1 MB',
    memoryPercentile: 79.5,
    language: 'python',
    code: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        hashmap = {}
        for i, n in enumerate(nums):
            diff = target - n
            if diff in hashmap:
                return [hashmap[diff], i]
            hashmap[n] = i
        return []
`,
    readmeContent: `# 1. Two Sum

## Problem Description
Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

## Solution Approach
Use a One-Pass Hash Table. As we iterate through the array, we check if the complement (\`target - nums[i]\`) exists in our hashmap.
`,
    aiExplanation: `### AI Code Analysis & Insight

**Complexity**
- **Time**: $O(N)$ - single traversal of array.
- **Space**: $O(N)$ - worst-case hashmap size.
`,
    submissionTime: '1 hour ago',
    gitStatus: 'synced',
    gitCommitHash: 'f4e3d2c',
    gitBranch: 'main',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)'
  },
  {
    id: 42,
    title: 'Trapping Rain Water',
    slug: 'trapping-rain-water',
    difficulty: 'Hard',
    tags: ['Array', 'Two Pointers', 'Dynamic Programming', 'Stack'],
    runtime: '8 ms',
    runtimePercentile: 97.4,
    memory: '19.8 MB',
    memoryPercentile: 92.1,
    language: 'cpp',
    code: `#include <vector>
#include <algorithm>

class Solution {
public:
    int trap(std::vector<int>& height) {
        int left = 0, right = height.size() - 1;
        int maxLeft = 0, maxRight = 0;
        int waterTrapped = 0;

        while (left < right) {
            if (height[left] <= height[right]) {
                if (height[left] >= maxLeft) {
                    maxLeft = height[left];
                } else {
                    waterTrapped += maxLeft - height[left];
                }
                left++;
            } else {
                if (height[right] >= maxRight) {
                    maxRight = height[right];
                } else {
                    waterTrapped += maxRight - height[right];
                }
                right--;
            }
        }
        return waterTrapped;
    }
};
`,
    readmeContent: `# 42. Trapping Rain Water

## Problem Description
Given \`n\` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.

## Solution Approach
**Two Pointers Technique**:
Instead of computing left and right max heights for every bar using extra arrays, maintain \`left\` and \`right\` pointers moving inwards.
`,
    aiExplanation: `### AI Code Analysis & Insight

**Optimization Note**
By using Two Pointers, we reduce space complexity from $O(N)$ (dynamic programming array) to $O(1)$ while keeping $O(N)$ execution speed!
`,
    submissionTime: '3 hours ago',
    gitStatus: 'synced',
    gitCommitHash: 'e1d2c3b',
    gitBranch: 'main',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)'
  },
  {
    id: 146,
    title: 'LRU Cache',
    slug: 'lru-cache',
    difficulty: 'Medium',
    tags: ['Hash Table', 'Linked List', 'Design', 'Doubly-Linked List'],
    runtime: '72 ms',
    runtimePercentile: 89.6,
    memory: '78.4 MB',
    memoryPercentile: 84.3,
    language: 'typescript',
    code: `class Node<K, V> {
  key: K;
  value: V;
  prev: Node<K, V> | null = null;
  next: Node<K, V> | null = null;

  constructor(key: K, value: V) {
    this.key = key;
    this.value = value;
  }
}

export class LRUCache {
  private capacity: number;
  private cache: Map<number, Node<number, number>>;
  private head: Node<number, number>;
  private tail: Node<number, number>;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map();
    this.head = new Node(0, 0);
    this.tail = new Node(0, 0);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  get(key: number): number {
    if (!this.cache.has(key)) return -1;
    const node = this.cache.get(key)!;
    this.moveToHead(node);
    return node.value;
  }

  put(key: number, value: number): void {
    if (this.cache.has(key)) {
      const node = this.cache.get(key)!;
      node.value = value;
      this.moveToHead(node);
    } else {
      const newNode = new Node(key, value);
      this.cache.set(key, newNode);
      this.addNode(newNode);
      if (this.cache.size > this.capacity) {
        const tail = this.popTail();
        this.cache.delete(tail.key);
      }
    }
  }

  private addNode(node: Node<number, number>) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  private removeNode(node: Node<number, number>) {
    const prev = node.prev!;
    const next = node.next!;
    prev.next = next;
    next.prev = prev;
  }

  private moveToHead(node: Node<number, number>) {
    this.removeNode(node);
    this.addNode(node);
  }

  private popTail(): Node<number, number> {
    const res = this.tail.prev!;
    this.removeNode(res);
    return res;
  }
}
`,
    readmeContent: `# 146. LRU Cache

## Problem Description
Design a data structure that follows the constraints of a **Least Recently Used (LRU) cache**.

Implement the \`LRUCache\` class:
- \`get(key)\` Get the value of the key if the key exists in the cache, otherwise return -1.
- \`put(key, value)\` Update or insert the value if key is not present.
`,
    aiExplanation: `### AI Code Analysis & Insight

**Architecture**
- **HashMap** provides $O(1)$ key lookup.
- **Doubly-Linked List** provides $O(1)$ removal and addition to head.
`,
    submissionTime: 'Yesterday at 18:40',
    gitStatus: 'synced',
    gitCommitHash: 'b9a8c7d',
    gitBranch: 'main',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(Capacity)'
  },
  {
    id: 207,
    title: 'Course Schedule',
    slug: 'course-schedule',
    difficulty: 'Medium',
    tags: ['Depth-First Search', 'Breadth-First Search', 'Graph', 'Topological Sort'],
    runtime: '15 ms',
    runtimePercentile: 93.1,
    memory: '14.5 MB',
    memoryPercentile: 86.7,
    language: 'python',
    code: `class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        adj = {i: [] for i in range(numCourses)}
        for crs, pre in prerequisites:
            adj[crs].append(pre)

        visitSet = set()

        def dfs(crs):
            if crs in visitSet:
                return False
            if adj[crs] == []:
                return True

            visitSet.add(crs)
            for pre in adj[crs]:
                if not dfs(pre):
                    return False
            visitSet.remove(crs)
            adj[crs] = []
            return True

        for crs in range(numCourses):
            if not dfs(crs):
                return False
        return True
`,
    readmeContent: `# 207. Course Schedule

## Problem Description
Determine if you can finish all courses given prerequisite dependencies. Equivalent to cycle detection in a Directed Graph.
`,
    aiExplanation: `### AI Code Analysis & Insight

Detecting cycles in directed graphs via DFS backtracking. Time complexity $O(V + E)$.
`,
    submissionTime: '2 days ago',
    gitStatus: 'synced',
    gitCommitHash: '98f7e6d',
    gitBranch: 'main',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)'
  },
  {
    id: 23,
    title: 'Merge k Sorted Lists',
    slug: 'merge-k-sorted-lists',
    difficulty: 'Hard',
    tags: ['Linked List', 'Divide and Conquer', 'Heap (Priority Queue)', 'Merge Sort'],
    runtime: '48 ms',
    runtimePercentile: 96.3,
    memory: '18.1 MB',
    memoryPercentile: 91.0,
    language: 'cpp',
    code: `#include <vector>
#include <queue>

struct ListNode {
    int val;
    ListNode *next;
    ListNode(int x) : val(x), next(nullptr) {}
};

class Solution {
public:
    ListNode* mergeKLists(std::vector<ListNode*>& lists) {
        auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
        std::priority_queue<ListNode*, std::vector<ListNode*>, decltype(cmp)> minHeap(cmp);

        for (auto node : lists) {
            if (node) minHeap.push(node);
        }

        ListNode dummy(0);
        ListNode* tail = &dummy;

        while (!minHeap.empty()) {
            ListNode* curr = minHeap.top();
            minHeap.pop();
            tail->next = curr;
            tail = tail->next;

            if (curr->next) minHeap.push(curr->next);
        }

        return dummy.next;
    }
};
`,
    readmeContent: `# 23. Merge k Sorted Lists

## Problem Description
Merge k sorted linked lists and return it as one sorted list.

## Solution
Min-Heap / Priority Queue technique to efficiently pick smallest head among k lists.
`,
    aiExplanation: `### AI Complexity Analysis
- **Time Complexity**: $O(N \\log k)$ where $N$ is total nodes and $k$ is total lists.
- **Space Complexity**: $O(k)$ min-heap memory.
`,
    submissionTime: '3 days ago',
    gitStatus: 'synced',
    gitCommitHash: '76a5b4c',
    gitBranch: 'main',
    timeComplexity: 'O(N log k)',
    spaceComplexity: 'O(k)'
  },
  {
    id: 238,
    title: 'Product of Array Except Self',
    slug: 'product-of-array-except-self',
    difficulty: 'Medium',
    tags: ['Array', 'Prefix Sum'],
    runtime: '18 ms',
    runtimePercentile: 95.4,
    memory: '22.3 MB',
    memoryPercentile: 89.2,
    language: 'python',
    code: `class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        res = [1] * len(nums)

        prefix = 1
        for i in range(len(nums)):
            res[i] = prefix
            prefix *= nums[i]

        postfix = 1
        for i in range(len(nums) - 1, -1, -1):
            res[i] *= postfix
            postfix *= nums[i]

        return res
`,
    readmeContent: `# 238. Product of Array Except Self

## Description
Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all elements of \`nums\` except \`nums[i]\`.
Must run without division and in $O(N)$ time.
`,
    aiExplanation: `Prefix & Postfix pass algorithm storing partial products in result output array.
`,
    submissionTime: '4 days ago',
    gitStatus: 'synced',
    gitCommitHash: '12c3b4a',
    gitBranch: 'main',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)'
  },
  {
    id: 200,
    title: 'Number of Islands',
    slug: 'number-of-islands',
    difficulty: 'Medium',
    tags: ['Array', 'Depth-First Search', 'Breadth-First Search', 'Union Find', 'Matrix'],
    runtime: '280 ms',
    runtimePercentile: 88.9,
    memory: '19.4 MB',
    memoryPercentile: 84.1,
    language: 'typescript',
    code: `export function numIslands(grid: string[][]): number {
  if (!grid || grid.length === 0) return 0;
  let count = 0;
  const rows = grid.length;
  const cols = grid[0].length;

  function dfs(r: number, c: number) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') {
      return;
    }
    grid[r][c] = '0'; // mark visited
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        dfs(r, c);
      }
    }
  }

  return count;
}
`,
    readmeContent: `# 200. Number of Islands

Given an \`m x n\` 2D binary grid \`grid\` which represents a map of '1's (land) and '0's (water), return the number of islands.
`,
    aiExplanation: `Matrix traversal with in-place grid modification for $O(1)$ aux space.
`,
    submissionTime: 'Pending in Queue',
    gitStatus: 'pending',
    timeComplexity: 'O(M * N)',
    spaceComplexity: 'O(M * N)'
  }
];

export const MOCK_QUEUE: SyncQueueItem[] = [
  {
    id: 'q-101',
    problemId: 200,
    problemTitle: 'Number of Islands',
    difficulty: 'Medium',
    language: 'typescript',
    timestamp: '15 mins ago',
    status: 'pending',
    retryCount: 0
  },
  {
    id: 'q-102',
    problemId: 124,
    problemTitle: 'Binary Tree Maximum Path Sum',
    difficulty: 'Hard',
    language: 'cpp',
    timestamp: '2 hours ago',
    status: 'failed',
    errorMessage: 'Git conflict: local branch main is ahead of origin by 1 commit.',
    retryCount: 2
  }
];

export const MOCK_COMMITS: CommitItem[] = [
  {
    hash: 'a7b8c9d',
    message: 'feat(leetcode): solve #217 Contains Duplicate [Easy]',
    date: '10 mins ago',
    author: 'Alex Dev <alex@dev.io>',
    filesCount: 2,
    problemId: 217
  },
  {
    hash: 'f4e3d2c',
    message: 'feat(leetcode): solve #1 Two Sum [Easy]',
    date: '1 hour ago',
    author: 'Alex Dev <alex@dev.io>',
    filesCount: 2,
    problemId: 1
  },
  {
    hash: 'e1d2c3b',
    message: 'feat(leetcode): solve #42 Trapping Rain Water [Hard]',
    date: '3 hours ago',
    author: 'Alex Dev <alex@dev.io>',
    filesCount: 2,
    problemId: 42
  },
  {
    hash: 'b9a8c7d',
    message: 'feat(leetcode): solve #146 LRU Cache [Medium]',
    date: 'Yesterday at 18:40',
    author: 'Alex Dev <alex@dev.io>',
    filesCount: 2,
    problemId: 146
  },
  {
    hash: '98f7e6d',
    message: 'feat(leetcode): solve #207 Course Schedule [Medium]',
    date: '2 days ago',
    author: 'Alex Dev <alex@dev.io>',
    filesCount: 2,
    problemId: 207
  }
];

export const MOCK_FILE_TREE: FileTreeNode = {
  name: 'leetcode-solutions',
  type: 'folder',
  path: '/',
  children: [
    {
      name: 'python',
      type: 'folder',
      path: '/python',
      children: [
        {
          name: '0001-two-sum',
          type: 'folder',
          path: '/python/0001-two-sum',
          problemId: 1,
          children: [
            { name: 'solution.py', type: 'file', path: '/python/0001-two-sum/solution.py', language: 'python', problemId: 1 },
            { name: 'README.md', type: 'file', path: '/python/0001-two-sum/README.md', problemId: 1 }
          ]
        },
        {
          name: '0207-course-schedule',
          type: 'folder',
          path: '/python/0207-course-schedule',
          problemId: 207,
          children: [
            { name: 'solution.py', type: 'file', path: '/python/0207-course-schedule/solution.py', language: 'python', problemId: 207 },
            { name: 'README.md', type: 'file', path: '/python/0207-course-schedule/README.md', problemId: 207 }
          ]
        },
        {
          name: '0217-contains-duplicate',
          type: 'folder',
          path: '/python/0217-contains-duplicate',
          problemId: 217,
          children: [
            { name: 'solution.py', type: 'file', path: '/python/0217-contains-duplicate/solution.py', language: 'python', problemId: 217 },
            { name: 'README.md', type: 'file', path: '/python/0217-contains-duplicate/README.md', problemId: 217 }
          ]
        },
        {
          name: '0238-product-of-array-except-self',
          type: 'folder',
          path: '/python/0238-product-of-array-except-self',
          problemId: 238,
          children: [
            { name: 'solution.py', type: 'file', path: '/python/0238-product-of-array-except-self/solution.py', language: 'python', problemId: 238 },
            { name: 'README.md', type: 'file', path: '/python/0238-product-of-array-except-self/README.md', problemId: 238 }
          ]
        }
      ]
    },
    {
      name: 'cpp',
      type: 'folder',
      path: '/cpp',
      children: [
        {
          name: '0023-merge-k-sorted-lists',
          type: 'folder',
          path: '/cpp/0023-merge-k-sorted-lists',
          problemId: 23,
          children: [
            { name: 'solution.cpp', type: 'file', path: '/cpp/0023-merge-k-sorted-lists/solution.cpp', language: 'cpp', problemId: 23 },
            { name: 'README.md', type: 'file', path: '/cpp/0023-merge-k-sorted-lists/README.md', problemId: 23 }
          ]
        },
        {
          name: '0042-trapping-rain-water',
          type: 'folder',
          path: '/cpp/0042-trapping-rain-water',
          problemId: 42,
          children: [
            { name: 'solution.cpp', type: 'file', path: '/cpp/0042-trapping-rain-water/solution.cpp', language: 'cpp', problemId: 42 },
            { name: 'README.md', type: 'file', path: '/cpp/0042-trapping-rain-water/README.md', problemId: 42 }
          ]
        }
      ]
    },
    {
      name: 'typescript',
      type: 'folder',
      path: '/typescript',
      children: [
        {
          name: '0146-lru-cache',
          type: 'folder',
          path: '/typescript/0146-lru-cache',
          problemId: 146,
          children: [
            { name: 'solution.ts', type: 'file', path: '/typescript/0146-lru-cache/solution.ts', language: 'typescript', problemId: 146 },
            { name: 'README.md', type: 'file', path: '/typescript/0146-lru-cache/README.md', problemId: 146 }
          ]
        }
      ]
    },
    { name: '.gitignore', type: 'file', path: '/.gitignore' },
    { name: 'README.md', type: 'file', path: '/README.md' }
  ]
};
