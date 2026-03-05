export interface Problem {
  id: number;
  name: string;
  topic: string;
  link: string;
  diff: 'easy' | 'medium' | 'hard';
  article: string;
}

export interface VardaanLink {
  label: string;
  url: string;
  msg: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string;
}

export interface Progress {
  problem_id: number;
  solved: boolean;
  solved_at?: string;
}

export type FilterType = 'all' | 'todo' | 'solved';
