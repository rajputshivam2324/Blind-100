'use client';

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { problemsData } from '@/lib/problems';
import appliedAiData from '@/lib/applied-ai-problems.json';
import { Problem, FilterType, ViewMode, CompanyData, CompanyProblem, Timeframe, CompanyDifficulty } from '@/types';
import Navbar from '@/components/Navbar';
import ProgressRing from '@/components/ProgressRing';
import SearchFilters from '@/components/SearchFilters';
import ProblemTable from '@/components/ProblemTable';
import ArticleModal from '@/components/ArticleModal';
import CompanyFilters from '@/components/CompanyFilters';
import CompanyTable from '@/components/CompanyTable';
import Toast from '@/components/Toast';

// localStorage key for persisting progress
const STORAGE_KEY = 'blind100_solved';

function loadLocalProgress(): Set<number> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return new Set(parsed);
    }
  } catch { /* corrupted data — start fresh */ }
  return new Set();
}

function saveLocalProgress(solved: Set<number>) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...solved]));
  } catch { /* storage full — silently fail */ }
}

// Expand ViewMode to include applied_ai
type ExtendedViewMode = ViewMode | 'applied_ai';

// Difficulty filter type
type DifficultyFilter = 'all' | 'easy' | 'medium' | 'hard';

export default function TrackerPage() {
  const { data: session, status } = useSession();
  const [viewMode, setViewMode] = useState<ExtendedViewMode>('blind100');
  const [filter, setFilter] = useState<FilterType>('all');
  const [diffFilter, setDiffFilter] = useState<DifficultyFilter>('all');
  const [query, setQuery] = useState('');
  const [solved, setSolved] = useState<Set<number>>(new Set());
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const hasMergedRef = useRef(false);

  // Company-wise state
  const [companyData, setCompanyData] = useState<CompanyData | null>(null);
  const [selectedCompany, setSelectedCompany] = useState('');
  const [timeframe, setTimeframe] = useState<Timeframe | 'all'>('all');
  const [companyDifficulty, setCompanyDifficulty] = useState<CompanyDifficulty>('all');
  const [companyQuery, setCompanyQuery] = useState('');

  // Step 1: Load from localStorage on mount (instant, no network)
  useEffect(() => {
    const local = loadLocalProgress();
    if (local.size > 0) {
      setSolved(local);
    }
  }, []);

  // Step 2: If authenticated, fetch from API and merge with localStorage
  useEffect(() => {
    if (status !== 'authenticated' || hasMergedRef.current) return;
    hasMergedRef.current = true;

    const mergeProgress = async () => {
      try {
        const res = await fetch('/api/progress', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (data.solved && Array.isArray(data.solved)) {
          setSolved(prev => {
            const merged = new Set([...prev, ...data.solved]);
            saveLocalProgress(merged);
            return merged;
          });
        }
      } catch {
        // DB not configured — local progress still works
      }
    };
    mergeProgress();
  }, [status]);

  // Lazy load company data when switching to company mode
  useEffect(() => {
    if (viewMode === 'company' && !companyData) {
      import('@/company-problems.json').then(mod => setCompanyData(mod.default as CompanyData));
    }
  }, [viewMode, companyData]);

  const saveProgress = useCallback(async (problemId: number, isSolved: boolean) => {
    if (status !== 'authenticated') return; // Only sync to API when authenticated
    try {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId, solved: isSolved })
      });
    } catch { /* silently fail — localStorage is the fallback */ }
  }, [status]);

  // Blind 100 filtering (progress + difficulty)
  const filteredProblems = useMemo(() => {
    return problemsData.filter(p => {
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.topic.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === 'all' ? true : filter === 'solved' ? solved.has(p.id) : !solved.has(p.id);
      const matchesDiff = diffFilter === 'all' ? true : p.diff === diffFilter;
      return matchesQuery && matchesFilter && matchesDiff;
    });
  }, [query, filter, diffFilter, solved]);

  const groupedProblems = useMemo(() => {
    const grouped: Record<string, Problem[]> = {};
    filteredProblems.forEach(p => { if (!grouped[p.topic]) grouped[p.topic] = []; grouped[p.topic].push(p); });
    return grouped;
  }, [filteredProblems]);

  // Applied AI filtering
  const filteredAiProblems = useMemo(() => {
    return appliedAiData.filter(p => {
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.topic.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === 'all' ? true : filter === 'solved' ? solved.has(p.id) : !solved.has(p.id);
      return matchesQuery && matchesFilter;
    });
  }, [query, filter, solved]);

  const groupedAiProblems = useMemo(() => {
    const grouped: Record<string, any[]> = {};
    filteredAiProblems.forEach(p => { if (!grouped[p.topic]) grouped[p.topic] = []; grouped[p.topic].push(p); });
    return grouped;
  }, [filteredAiProblems]);

  // Company-wise filtering
  const filteredCompanyProblems = useMemo(() => {
    if (!companyData) return [];
    let results: CompanyProblem[] = companyData.problems;

    // Filter by company + timeframe using tags
    if (selectedCompany) {
      const matchingIds = new Set<number>();
      for (const [pid, ptags] of Object.entries(companyData.tags)) {
        for (const tag of ptags) {
          if (tag.c === selectedCompany && (timeframe === 'all' || tag.t === timeframe)) {
            matchingIds.add(Number(pid));
            break;
          }
        }
      }
      results = results.filter(p => matchingIds.has(p.id));
    } else if (timeframe !== 'all') {
      const matchingIds = new Set<number>();
      for (const [pid, ptags] of Object.entries(companyData.tags)) {
        if (ptags.some(tag => tag.t === timeframe)) matchingIds.add(Number(pid));
      }
      results = results.filter(p => matchingIds.has(p.id));
    }

    // Filter by difficulty
    if (companyDifficulty !== 'all') {
      results = results.filter(p => p.difficulty === companyDifficulty);
    }

    // Filter by search query
    if (companyQuery) {
      const q = companyQuery.toLowerCase();
      results = results.filter(p => p.title.toLowerCase().includes(q));
    }

    // Sort by frequency (highest first) for selected company
    if (selectedCompany && companyData.tags) {
      // Pre-compute frequency map to avoid O(n²) lookups during sort
      const freqMap = new Map<number, number>();
      for (const r of results) {
        const ptags = companyData.tags[String(r.id)];
        if (ptags) {
          let max = 0;
          for (const t of ptags) {
            if (t.c === selectedCompany && t.f > max) max = t.f;
          }
          freqMap.set(r.id, max);
        } else {
          freqMap.set(r.id, 0);
        }
      }
      results = [...results].sort((a, b) => (freqMap.get(b.id) || 0) - (freqMap.get(a.id) || 0));
    }

    return results;
  }, [companyData, selectedCompany, timeframe, companyDifficulty, companyQuery]);

  // Stats
  const stats = useMemo(() => {
    const total = problemsData.length;
    const solvedCount = solved.size;
    const easy = problemsData.filter(p => p.diff === 'easy' && solved.has(p.id)).length;
    const med = problemsData.filter(p => p.diff === 'medium' && solved.has(p.id)).length;
    const hard = problemsData.filter(p => p.diff === 'hard' && solved.has(p.id)).length;
    return { total, solvedCount, easy, med, hard };
  }, [solved]);

  const toggleSolved = useCallback((id: number) => {
    setSolved(prev => {
      const next = new Set(prev);
      const willSolve = !next.has(id);
      if (willSolve) next.add(id); else next.delete(id);

      // Always save to localStorage
      saveLocalProgress(next);

      // Sync to API if authenticated
      saveProgress(id, willSolve);

      // Show toast for unauthenticated users (only occasionally, not every toggle)
      if (status !== 'authenticated' && next.size === 1) {
        setToastMessage('Sign in to sync progress across devices');
        setTimeout(() => setToastMessage(''), 4000);
      }

      return next;
    });
  }, [saveProgress, status]);

  const closeModal = useCallback(() => setSelectedProblem(null), []);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--cream)' }}>
        <p className="font-mono text-[var(--ink-soft)]">Loading...</p>
      </div>
    );
  }

  return (
    <>
      <div className="tracker-bg-container">
        <div className="tracker-bg"></div>
        <div className="tracker-overlay"></div>
      </div>
      <Navbar />
      <main style={{ padding: '100px 20px 40px', maxWidth: '960px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Auth Banner for unauthenticated users */}
        {status === 'unauthenticated' && (
          <div className="auth-banner">
            <div className="auth-banner-content">
              <span className="auth-banner-icon">◈</span>
              <p>Your progress is saved locally. <button className="auth-banner-link" onClick={() => signIn('google')}>Sign in</button> to sync across devices.</p>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="header">
          <div className="title-group">
            <h1>{viewMode === 'blind100' ? 'Blind 100' : viewMode === 'applied_ai' ? 'Applied AI' : 'Company-wise'}</h1>
            <p>{viewMode === 'blind100' ? 'Interview Tracker' : viewMode === 'applied_ai' ? '200+ Core & System Design Questions' : `${filteredCompanyProblems.length} problems${selectedCompany ? ` • ${selectedCompany}` : ''}`}</p>
          </div>
          <div className="header-right">
            {viewMode === 'blind100' && (
              <ProgressRing solved={stats.solvedCount} total={stats.total} easy={stats.easy} med={stats.med} hard={stats.hard} />
            )}
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="view-toggle">
          <button className={`toggle-btn ${viewMode === 'blind100' ? 'active' : ''}`} onClick={() => setViewMode('blind100')}>
            Blind 100
          </button>
          <button className={`toggle-btn ${viewMode === 'applied_ai' ? 'active' : ''}`} onClick={() => setViewMode('applied_ai')}>
            Applied AI 2026
          </button>
          <button className={`toggle-btn ${viewMode === 'company' ? 'active' : ''}`} onClick={() => setViewMode('company')}>
            Company-wise
          </button>
        </div>

        {/* Blind 100 View */}
        {viewMode === 'blind100' && (
          <>
            <SearchFilters
              query={query}
              setQuery={setQuery}
              filter={filter}
              setFilter={setFilter}
              diffFilter={diffFilter}
              setDiffFilter={setDiffFilter}
            />
            <ProblemTable groupedProblems={groupedProblems} solved={solved} onToggle={toggleSolved} onOpenArticle={setSelectedProblem} isAuthenticated={status === 'authenticated'} showVardaanAndAction={true} />
          </>
        )}

        {/* Applied AI View */}
        {viewMode === 'applied_ai' && (
          <>
            <SearchFilters
              query={query}
              setQuery={setQuery}
              filter={filter}
              setFilter={setFilter}
              diffFilter={diffFilter}
              setDiffFilter={setDiffFilter}
            />
            <ProblemTable groupedProblems={groupedAiProblems} solved={solved} onToggle={toggleSolved} onOpenArticle={setSelectedProblem} isAuthenticated={status === 'authenticated'} showVardaanAndAction={false} />
          </>
        )}

        {/* Company-wise View */}
        {viewMode === 'company' && companyData && (
          <>
            <CompanyFilters
              companies={companyData.companies}
              selectedCompany={selectedCompany}
              setSelectedCompany={setSelectedCompany}
              timeframe={timeframe}
              setTimeframe={setTimeframe}
              difficulty={companyDifficulty}
              setDifficulty={setCompanyDifficulty}
              query={companyQuery}
              setQuery={setCompanyQuery}
            />
            <CompanyTable
              problems={filteredCompanyProblems}
              tags={companyData.tags}
              selectedCompany={selectedCompany}
              onCompanyClick={setSelectedCompany}
            />
          </>
        )}

        {viewMode === 'company' && !companyData && (
          <div style={{ textAlign: 'center', padding: '48px', color: 'var(--ink-soft)', fontFamily: "'DM Mono', monospace", fontSize: '14px' }}>
            Loading company data...
          </div>
        )}
      </main>

      <ArticleModal problem={selectedProblem} onClose={closeModal} />
      
      {/* Auth Toast */}
      <Toast message={toastMessage} show={!!toastMessage} />

      <style jsx>{`
        .tracker-bg-container {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          z-index: -1;
          overflow: hidden;
        }
        .tracker-bg {
          position: absolute;
          top: -10%; left: -10%; right: -10%; bottom: -10%;
          background: url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=100&w=3000&auto=format&fit=crop') center/cover no-repeat;
          animation: slowPanTracker 45s ease-in-out infinite alternate;
        }
        .tracker-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(5, 10, 21, 0.1) 0%, rgba(5, 10, 21, 0.6) 100%);
          pointer-events: none;
        }
        @keyframes slowPanTracker {
          0% { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.08) translate(-1%, 1%); }
        }

        /* Auth Banner */
        .auth-banner {
          margin-bottom: 24px;
          padding: 14px 20px;
          background: rgba(144, 205, 244, 0.08);
          border: 1px solid rgba(144, 205, 244, 0.2);
          border-radius: 16px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .auth-banner-content {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.85);
        }
        .auth-banner-icon {
          color: #90cdf4;
          font-size: 18px;
          flex-shrink: 0;
        }
        .auth-banner-link {
          background: none;
          border: none;
          color: #90cdf4;
          font-weight: 700;
          cursor: pointer;
          text-decoration: underline;
          text-underline-offset: 3px;
          font-size: 14px;
          font-family: inherit;
          padding: 0;
          transition: color 0.2s;
        }
        .auth-banner-link:hover {
          color: #ffffff;
        }

        .header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 24px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--border);
          flex-wrap: wrap;
          gap: 20px;
        }
        .title-group h1 {
          font-family: 'Playfair Display', serif;
          font-size: 42px;
          font-weight: 400;
          letter-spacing: -1px;
          line-height: 1;
        }
        .title-group p {
          font-size: 12px;
          font-weight: 300;
          color: var(--ink-soft);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-top: 6px;
        }
        .header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .view-toggle {
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
          padding: 8px;
          border-radius: 20px;
          background: var(--bg-color);
          box-shadow: var(--nm-glass-in);
          width: fit-content;
        }
        .toggle-btn {
          padding: 10px 20px;
          border: none;
          border-radius: 14px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          background: transparent;
          color: var(--ink-soft);
        }
        .toggle-btn:hover { color: var(--ink); }
        .toggle-btn.active {
          background: var(--bg-color);
          color: var(--ink);
          box-shadow: var(--nm-glass-out-sm);
        }
      `}</style>
    </>
  );
}
