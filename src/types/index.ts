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

// Company-wise types
export type Timeframe = 'thirty-days' | 'three-months' | 'six-months' | 'more-than-six-months';

export interface CompanyProblem {
  id: number;
  title: string;
  url: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  acceptance: number;
}

export interface CompanyTag {
  c: string;       // company name
  t: Timeframe;    // timeframe
  f: number;       // frequency percentage
}

export interface CompanyData {
  problems: CompanyProblem[];
  tags: Record<string, CompanyTag[]>;
  companies: string[];
}

export type CompanyDifficulty = 'all' | 'Easy' | 'Medium' | 'Hard';
export type ViewMode = 'blind100' | 'company';
