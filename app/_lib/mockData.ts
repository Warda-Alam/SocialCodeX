// ─── Mock User ───────────────────────────────────────────────────────────────
export const mockUser = {
  id: "1",
  name: "Alex Rivera",
  username: "alex_dev",
  githubHandle: "alex-dev",
  avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=alex_dev&backgroundColor=1a1a2e",
  bio: "Full-stack developer obsessed with OSS. Building in public. React, Node, Rust.",
  location: "San Francisco, CA",
  openToWork: true,
  skills: ["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Rust", "Docker", "GraphQL", "Redis"],
  stats: {
    repos: 47,
    problemsSolved: 234,
    followers: 312,
    following: 189,
    commits: 847,
    prs: 63,
    issues: 91,
    streak: 12,
    longestStreak: 28,
    starsEarned: 1_243,
  },
  leetcode: {
    easy: 98,
    medium: 112,
    hard: 24,
    total: 234,
    maxTotal: 3000,
  },
};

// ─── Mock Feed Posts ──────────────────────────────────────────────────────────
export type FeedItem = {
  id: string;
  type: "devto" | "hackernews" | "user";
  title: string;
  summary?: string;
  source: string;
  sourceLabel: string;
  author?: string;
  authorAvatar?: string;
  authorHandle?: string;
  time: string;
  tags: string[];
  likes: number;
  liked?: boolean;
  bookmarked?: boolean;
  url?: string;
};

export const mockFeed: FeedItem[] = [
  {
    id: "f1",
    type: "devto",
    title: "Building a Type-Safe API with tRPC and Next.js 16",
    summary: "A deep dive into end-to-end type safety without code generation. tRPC has changed how I ship APIs forever.",
    source: "DEV.to",
    sourceLabel: "DEV",
    author: "Sarah Chen",
    authorAvatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=sarah&backgroundColor=1a1a2e",
    authorHandle: "sarah_codes",
    time: "2h ago",
    tags: ["typescript", "nextjs", "trpc"],
    likes: 247,
    bookmarked: true,
  },
  {
    id: "f2",
    type: "hackernews",
    title: "SQLite is not a toy database",
    summary: "HN discussion on using SQLite in production at scale — 10M+ users, no postgres needed.",
    source: "Hacker News",
    sourceLabel: "HN",
    time: "4h ago",
    tags: ["database", "sqlite", "backend"],
    likes: 1832,
  },
  {
    id: "f3",
    type: "user",
    title: "Just shipped v2 of my open-source CLI tool 🚀",
    summary: "After 3 months of refactoring, devkit v2 is live. Blazing fast, plugin-based, and fully typed. Link in bio!",
    source: "SocialCodeX",
    sourceLabel: "POST",
    author: "Maya Patel",
    authorAvatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=maya&backgroundColor=1a1a2e",
    authorHandle: "maya_builds",
    time: "6h ago",
    tags: ["cli", "opensource", "nodejs"],
    likes: 89,
    liked: true,
  },
  {
    id: "f4",
    type: "devto",
    title: "10 Rust Patterns Every Systems Programmer Should Know",
    summary: "From ownership tricks to zero-cost abstractions — patterns that will make your Rust code more idiomatic.",
    source: "DEV.to",
    sourceLabel: "DEV",
    author: "Liam Torres",
    authorAvatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=liam&backgroundColor=1a1a2e",
    authorHandle: "liam_rust",
    time: "8h ago",
    tags: ["rust", "systems", "programming"],
    likes: 512,
  },
  {
    id: "f5",
    type: "hackernews",
    title: "The case against feature flags as configuration",
    summary: "Why treating feature flags as permanent config is a trap, and what to do instead.",
    source: "Hacker News",
    sourceLabel: "HN",
    time: "12h ago",
    tags: ["engineering", "devops", "architecture"],
    likes: 643,
  },
  {
    id: "f6",
    type: "user",
    title: "Finally cracked the Two Sum problem in O(n) — here's my thought process",
    summary: "LeetCode 1 is the gateway drug. Here's how I went from brute-force O(n²) to hash map O(n) with diagrams.",
    source: "SocialCodeX",
    sourceLabel: "POST",
    author: "Jordan Kim",
    authorAvatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=jordan&backgroundColor=1a1a2e",
    authorHandle: "jordan_leetcodes",
    time: "1d ago",
    tags: ["leetcode", "algorithms", "python"],
    likes: 156,
  },
  {
    id: "f7",
    type: "devto",
    title: "CSS Container Queries Are Here and They're Amazing",
    summary: "Container queries finally let us style components based on their parent's size, not the viewport. Game changer for design systems.",
    source: "DEV.to",
    sourceLabel: "DEV",
    author: "Priya Sharma",
    authorAvatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=priya&backgroundColor=1a1a2e",
    authorHandle: "priya_css",
    time: "1d ago",
    tags: ["css", "frontend", "webdev"],
    likes: 388,
    bookmarked: false,
  },
];

// ─── Mock Repositories ────────────────────────────────────────────────────────
export type Repo = {
  id: string;
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  pinned: boolean;
  updatedAt: string;
};

export const mockRepos: Repo[] = [
  {
    id: "r1",
    name: "devkit-cli",
    description: "A blazing fast, plugin-based CLI framework for developer tooling. Written in TypeScript.",
    language: "TypeScript",
    languageColor: "#3178C6",
    stars: 847,
    forks: 92,
    pinned: true,
    updatedAt: "2 days ago",
  },
  {
    id: "r2",
    name: "react-query-cache",
    description: "Zero-config intelligent caching layer for React Query with persistent storage adapters.",
    language: "TypeScript",
    languageColor: "#3178C6",
    stars: 423,
    forks: 37,
    pinned: true,
    updatedAt: "1 week ago",
  },
  {
    id: "r3",
    name: "rust-http-bench",
    description: "HTTP benchmarking tool written in Rust. 10x faster than wrk for steady-state load testing.",
    language: "Rust",
    languageColor: "#CE422B",
    stars: 312,
    forks: 18,
    pinned: true,
    updatedAt: "3 weeks ago",
  },
  {
    id: "r4",
    name: "pg-migrate-safe",
    description: "Zero-downtime PostgreSQL migration runner with rollback support and dry-run mode.",
    language: "Go",
    languageColor: "#00ADD8",
    stars: 198,
    forks: 41,
    pinned: true,
    updatedAt: "1 month ago",
  },
  {
    id: "r5",
    name: "dotfiles",
    description: "My neovim, tmux, and zsh config with 1-command setup script.",
    language: "Shell",
    languageColor: "#89E051",
    stars: 89,
    forks: 23,
    pinned: false,
    updatedAt: "2 months ago",
  },
  {
    id: "r6",
    name: "leetcode-solutions",
    description: "My solutions to 234 LeetCode problems with explanations. Python + TypeScript.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 67,
    forks: 31,
    pinned: false,
    updatedAt: "Yesterday",
  },
];

// ─── Mock Contribution Grid ───────────────────────────────────────────────────
type ContributionLevel = 0 | 1 | 2 | 3 | 4;

function generateContributions(): ContributionLevel[] {
  const weeks = 52;
  const days = weeks * 7;
  return Array.from({ length: days }, (_, i) => {
    // Recent weeks have more activity
    const recency = i / days;
    const rand = Math.random();
    if (rand < 0.35 - recency * 0.1) return 0;
    if (rand < 0.6) return 1;
    if (rand < 0.78) return 2;
    if (rand < 0.9) return 3;
    return 4;
  }) as ContributionLevel[];
}

export const mockContributions = generateContributions();

// ─── Mock Activity Timeline ───────────────────────────────────────────────────
export const mockActivity = [
  { id: "a1", type: "commit", repo: "devkit-cli", message: "feat: add plugin hot-reload support", time: "2h ago" },
  { id: "a2", type: "pr", repo: "react-query-cache", message: "Merged PR #47: Add IndexedDB adapter", time: "Yesterday" },
  { id: "a3", type: "star", repo: "prisma/prisma", message: "Starred prisma/prisma", time: "2 days ago" },
  { id: "a4", type: "issue", repo: "devkit-cli", message: "Closed: CLI hangs on Windows WSL2 paths (#89)", time: "3 days ago" },
  { id: "a5", type: "commit", repo: "rust-http-bench", message: "perf: use io_uring for async I/O on Linux", time: "4 days ago" },
  { id: "a6", type: "pr", repo: "pg-migrate-safe", message: "Opened PR: Add --dry-run flag for production migrations", time: "1 week ago" },
];

// ─── Mock Challenges ──────────────────────────────────────────────────────────
export type Difficulty = "Easy" | "Medium" | "Hard";

export type Challenge = {
  id: string;
  number: number;
  title: string;
  difficulty: Difficulty;
  topics: string[];
  acceptance: number;
  solved: boolean;
};

export const mockChallenges: Challenge[] = [
  { id: "c1", number: 1, title: "Two Sum", difficulty: "Easy", topics: ["Array", "Hash Map"], acceptance: 51.3, solved: true },
  { id: "c2", number: 2, title: "Add Two Numbers", difficulty: "Medium", topics: ["Linked List", "Math"], acceptance: 42.1, solved: true },
  { id: "c3", number: 3, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", topics: ["Sliding Window", "String"], acceptance: 34.9, solved: true },
  { id: "c4", number: 5, title: "Longest Palindromic Substring", difficulty: "Medium", topics: ["DP", "String"], acceptance: 33.8, solved: false },
  { id: "c5", number: 10, title: "Regular Expression Matching", difficulty: "Hard", topics: ["DP", "Recursion"], acceptance: 28.2, solved: false },
  { id: "c6", number: 15, title: "3Sum", difficulty: "Medium", topics: ["Array", "Two Pointers", "Sorting"], acceptance: 33.7, solved: true },
  { id: "c7", number: 20, title: "Valid Parentheses", difficulty: "Easy", topics: ["Stack", "String"], acceptance: 40.8, solved: true },
  { id: "c8", number: 21, title: "Merge Two Sorted Lists", difficulty: "Easy", topics: ["Linked List", "Recursion"], acceptance: 63.2, solved: true },
  { id: "c9", number: 42, title: "Trapping Rain Water", difficulty: "Hard", topics: ["Two Pointers", "Stack", "DP"], acceptance: 60.7, solved: false },
  { id: "c10", number: 53, title: "Maximum Subarray", difficulty: "Medium", topics: ["Array", "DP"], acceptance: 50.2, solved: true },
  { id: "c11", number: 70, title: "Climbing Stairs", difficulty: "Easy", topics: ["DP", "Memoization"], acceptance: 52.4, solved: true },
  { id: "c12", number: 121, title: "Best Time to Buy and Sell Stock", difficulty: "Easy", topics: ["Array", "DP"], acceptance: 54.9, solved: true },
  { id: "c13", number: 200, title: "Number of Islands", difficulty: "Medium", topics: ["BFS", "DFS", "Union Find"], acceptance: 57.6, solved: false },
  { id: "c14", number: 207, title: "Course Schedule", difficulty: "Medium", topics: ["Graph", "BFS", "Topological Sort"], acceptance: 45.6, solved: false },
  { id: "c15", number: 295, title: "Find Median from Data Stream", difficulty: "Hard", topics: ["Heap", "Two Pointers"], acceptance: 52.0, solved: false },
];

// ─── Mock Leaderboard ─────────────────────────────────────────────────────────
export const mockLeaderboard = [
  { rank: 1, username: "priya_codes", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=priya&backgroundColor=1a1a2e", solved: 47, streak: 31 },
  { rank: 2, username: "alex_dev", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=alex_dev&backgroundColor=1a1a2e", solved: 39, streak: 12 },
  { rank: 3, username: "liam_rust", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=liam&backgroundColor=1a1a2e", solved: 33, streak: 8 },
  { rank: 4, username: "maya_builds", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=maya&backgroundColor=1a1a2e", solved: 28, streak: 15 },
  { rank: 5, username: "jordan_leetcodes", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=jordan&backgroundColor=1a1a2e", solved: 21, streak: 5 },
];

// ─── Mock Trending Topics ─────────────────────────────────────────────────────
export const mockTrending = [
  { tag: "typescript", posts: 1842 },
  { tag: "nextjs", posts: 1203 },
  { tag: "rust", posts: 987 },
  { tag: "leetcode", posts: 834 },
  { tag: "webassembly", posts: 612 },
  { tag: "openai", posts: 589 },
  { tag: "bun", posts: 445 },
  { tag: "htmx", posts: 312 },
];

// ─── Mock Suggested Devs ─────────────────────────────────────────────────────
export const mockSuggestedDevs = [
  { id: "d1", name: "Priya Sharma", username: "priya_css", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=priya&backgroundColor=1a1a2e", bio: "CSS wizard & design systems", following: false },
  { id: "d2", name: "Liam Torres", username: "liam_rust", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=liam&backgroundColor=1a1a2e", bio: "Rust & systems programming", following: false },
  { id: "d3", name: "Jordan Kim", username: "jordan_leetcodes", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=jordan&backgroundColor=1a1a2e", bio: "Algo nerd, 400+ solved", following: true },
];

// ─── Challenge Problem Description (example) ─────────────────────────────────
export const mockProblemDescription = `## Two Sum

Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to* \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.

---

**Example 1:**
\`\`\`
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,4], target = 6
Output: [1,2]
\`\`\`

**Constraints:**
- \`2 <= nums.length <= 10^4\`
- \`-10^9 <= nums[i] <= 10^9\`
- \`-10^9 <= target <= 10^9\`
- Only one valid answer exists.

---

**Follow-up:** Can you come up with an algorithm that is less than O(n²) time complexity?`;

export const defaultCode = `def two_sum(nums: list[int], target: int) -> list[int]:
    """
    Find two numbers that add up to target.
    Return their indices.
    """
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

# Test
print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))       # [1, 2]
`;
