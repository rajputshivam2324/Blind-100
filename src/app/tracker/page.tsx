'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { problemsData } from '@/lib/problems';
import { Problem, FilterType } from '@/types';
import Navbar from '@/components/Navbar';
import ProgressRing from '@/components/ProgressRing';
import SearchFilters from '@/components/SearchFilters';
import ProblemTable from '@/components/ProblemTable';
import ArticleModal from '@/components/ArticleModal';

export default function TrackerPage() {
  const { data: session, status } = useSession();
  const [filter, setFilter] = useState<FilterType>('all');
  const [query, setQuery] = useState('');
  const [solved, setSolved] = useState<Set<number>>(new Set());
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const router = useRouter();

  // Redirect if unauthenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/');
    }
  }, [status, router]);

  // Load progress from API
  useEffect(() => {
    if (status !== 'authenticated') return;

    fetch('/api/progress', { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        if (data.solved && Array.isArray(data.solved)) {
          setSolved(new Set(data.solved));
        }
      })
      .catch(err => console.error("Error loading progress:", err));
  }, [status]);

  // Save progress via API
  const saveProgress = async (problemId: number, isSolved: boolean) => {
    try {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problemId, solved: isSolved })
      });
    } catch (err) {
      console.error("Error saving progress:", err);
    }
  };

  // Filter problems
  const filteredProblems = useMemo(() => {
    return problemsData.filter(p => {
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.topic.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === 'all'
        ? true
        : filter === 'solved'
          ? solved.has(p.id)
          : !solved.has(p.id);
      return matchesQuery && matchesFilter;
    });
  }, [query, filter, solved]);

  // Group by topic
  const groupedProblems = useMemo(() => {
    const grouped: Record<string, Problem[]> = {};
    filteredProblems.forEach(p => {
      if (!grouped[p.topic]) grouped[p.topic] = [];
      grouped[p.topic].push(p);
    });
    return grouped;
  }, [filteredProblems]);

  // Stats
  const stats = useMemo(() => {
    const total = problemsData.length;
    const solvedCount = solved.size;
    const easy = problemsData.filter(p => p.diff === 'easy' && solved.has(p.id)).length;
    const med = problemsData.filter(p => p.diff === 'medium' && solved.has(p.id)).length;
    const hard = problemsData.filter(p => p.diff === 'hard' && solved.has(p.id)).length;
    return { total, solvedCount, easy, med, hard };
  }, [solved]);

  // Toggle solved
  const toggleSolved = (id: number) => {
    const newSolved = new Set(solved);
    const willSolve = !newSolved.has(id);

    if (willSolve) {
      newSolved.add(id);
    } else {
      newSolved.delete(id);
    }

    setSolved(newSolved);
    saveProgress(id, willSolve);
  };

  if (status === 'loading' || status === 'unauthenticated') {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--cream)' }}>
        <p className="font-mono text-[var(--ink-soft)]">Loading...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main style={{ padding: '100px 20px 40px', maxWidth: '960px', margin: '0 auto' }}>
        {/* Header */}
        <div className="header">
          <div className="title-group">
            <h1>Blind 100</h1>
            <p>Interview Tracker</p>
          </div>
          <div className="header-right">

            <ProgressRing solved={stats.solvedCount} total={stats.total} easy={stats.easy} med={stats.med} hard={stats.hard} />
          </div>
        </div>

        {/* Controls */}
        <SearchFilters query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} />

        {/* Problem Table */}
        <ProblemTable
          groupedProblems={groupedProblems}
          solved={solved}
          onToggle={toggleSolved}
          onOpenArticle={setSelectedProblem}
        />
      </main>

      {/* Article Modal */}
      <ArticleModal
        problem={selectedProblem}
        onClose={() => setSelectedProblem(null)}
      />

      <style jsx>{`
        .header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 36px;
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

        .user-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px 6px 6px;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 40px;
          font-size: 12px;
          color: var(--ink-soft);
          cursor: pointer;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s;
        }

        .user-pill:hover {
          border-color: var(--hazel);
          color: var(--ink);
        }

        .user-avatar {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: var(--hazel-lt);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          color: var(--hazel-dk);
          font-weight: 600;
        }

        .user-avatar-img {
          width: 26px;
          height: 26px;
          border-radius: 50%;
        }
      `}</style>
    </>
  );
}
