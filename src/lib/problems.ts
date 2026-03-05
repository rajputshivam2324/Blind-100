import problems from '../problems.json';
import { Problem, VardaanLink } from '@/types';

export const problemsData: Problem[] = problems.map((p: any) => ({
  id: p.id,
  name: p.name,
  topic: p.topic,
  link: p.link,
  diff: p.diff as 'easy' | 'medium' | 'hard',
  article: p.article
}));

export const vardaanLinks: VardaanLink[] = [
  { label: "✦ mind = blown", url: "https://visualgo.net/en/sorting", msg: "✦ VisuAlgo — watch algorithms literally dance" },
  { label: "⚡ neetcode way", url: "https://neetcode.io/roadmap", msg: "⚡ The NeetCode Roadmap — your new bible" },
  { label: "🎲 trust the algo", url: "https://cp-algorithms.com/", msg: "🎲 CP-Algorithms — down the rabbit hole you go" },
  { label: "🌀 back to roots", url: "https://www.youtube.com/watch?v=HtSuA80QTyo", msg: "🌀 Harvard CS50 — where it all begins" },
  { label: "🔥 sneaky patterns", url: "https://labuladong.gitbook.io/algo-en/", msg: "🔥 labuladong — the patterns they don't teach" },
  { label: "🪄 draw the tree", url: "https://excalidraw.com/", msg: "🪄 Excalidraw — thinking visually unlocks it" },
  { label: "🎯 grind 75", url: "https://www.techinterviewhandbook.org/grind75", msg: "🎯 Grind 75 — the real blind 75 reloaded" },
  { label: "💡 mock it live", url: "https://interviewing.io/", msg: "💡 interviewing.io — real engineers, real pressure" },
  { label: "🧠 big-o at glance", url: "https://bigocheatsheet.com/", msg: "🧠 Big-O Cheat Sheet — print & frame this" },
  { label: "🎪 12k stars repo", url: "https://github.com/kdn251/interviews", msg: "🎪 Interview repo — 12k devs can't be wrong" },
  { label: "🔭 graph editor", url: "https://csacademy.com/app/graph_editor/", msg: "🔭 Draw your graph solution — live!" },
  { label: "🏔 next level", url: "https://usaco.guide/", msg: "🏔 USACO Guide — competitive programming awaits" },
  { label: "💎 hidden gem", url: "https://www.youtube.com/@NeetCodeIO", msg: "💎 NeetCode YouTube — subscribe or regret" },
  { label: "🎋 striver sheet", url: "https://www.youtube.com/@takeUforward", msg: "🎋 takeUforward — Striver's SDE Sheet, free" },
  { label: "🚀 peer mock", url: "https://www.pramp.com/", msg: "🚀 Pramp — free peer mock interviews, no excuses" },
  { label: "🎠 bari explains", url: "https://www.youtube.com/watch?v=EAR7De6Goz4", msg: "🎠 Abdul Bari — algorithms explained beautifully" },
  { label: "🧩 community gold", url: "https://leetcode.com/discuss/study-guide/", msg: "🧩 LeetCode Study Guides — community wisdom" },
  { label: "🌊 gfg deep dive", url: "https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/", msg: "🌊 GFG Graphs — every variant covered" },
  { label: "🫧 watch bst live", url: "https://visualgo.net/en/bst", msg: "🫧 VisuAlgo BST — rotations make sense now" },
  { label: "🎭 the legend", url: "https://github.com/jwasham/coding-interview-university", msg: "🎭 Coding Interview University — a legend's roadmap" },
  { label: "🌸 structured", url: "https://workat.tech/problem-solving/practice", msg: "🌸 workat.tech — structured, no fluff" },
  { label: "🌙 kattis grind", url: "https://open.kattis.com/", msg: "🌙 Kattis — for when LeetCode feels easy" },
  { label: "⏱ time it", url: "https://codeforces.com/problemset", msg: "⏱ Codeforces — where competitive programmers live" },
  { label: "🔬 complexity viz", url: "https://www.cs.usfca.edu/~galles/visualization/Algorithms.html", msg: "🔬 USF Visualizations — every data structure animated" },
  { label: "🪩 system design", url: "https://github.com/donnemartin/system-design-primer", msg: "🪩 System Design Primer — 200k stars. You're welcome." },
];

export function getVardaanLink(index: number): VardaanLink {
  return vardaanLinks[index % vardaanLinks.length];
}

export function getProblemsByTopic(): Record<string, Problem[]> {
  const grouped: Record<string, Problem[]> = {};
  problemsData.forEach(p => {
    if (!grouped[p.topic]) grouped[p.topic] = [];
    grouped[p.topic].push(p);
  });
  return grouped;
}
