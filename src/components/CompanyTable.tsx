'use client';

import { useState, useEffect, useMemo } from 'react';
import { CompanyProblem, CompanyTag } from '@/types';
import DifficultyBadge from './ui/DifficultyBadge';

interface CompanyTableProps {
  problems: CompanyProblem[];
  tags: Record<string, CompanyTag[]>;
  selectedCompany: string;
  onCompanyClick: (company: string) => void;
}

const PAGE_SIZE = 20;

export default function CompanyTable({ problems, tags, selectedCompany, onCompanyClick }: CompanyTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 when the problem list changes (filters applied)
  useEffect(() => {
    setCurrentPage(1);
  }, [problems]);

  const totalPages = Math.max(1, Math.ceil(problems.length / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageProblems = problems.slice(startIndex, startIndex + PAGE_SIZE);

  // Build page number buttons (show max 7 with ellipsis)
  const pageNumbers = useMemo(() => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('ellipsis');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push('ellipsis');
      pages.push(totalPages);
    }
    return pages;
  }, [currentPage, totalPages]);

  if (problems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px', color: 'var(--ink-soft)', fontFamily: "'DM Mono', monospace", fontSize: '14px' }}>
        No problems found. Select a company or adjust filters.
      </div>
    );
  }

  return (
    <div className="company-table">
      <div className="table-head">
        <span>#</span>
        <span>Problem</span>
        <span>Difficulty</span>
        <span>Acceptance</span>
        <span>Freq</span>
        <span>Companies</span>
      </div>
      <div className="table-body">
        {pageProblems.map((p, i) => {
          const problemTags = tags[String(p.id)] || [];
          // Get unique companies, prioritizing selected company first
          const allCompanies = [...new Set(problemTags.map(t => t.c))];
          const sortedCompanies = selectedCompany
            ? [
                ...allCompanies.filter(c => c === selectedCompany),
                ...allCompanies.filter(c => c !== selectedCompany),
              ]
            : allCompanies;
          const uniqueCompanies = sortedCompanies.slice(0, 5);
          const remainingCount = allCompanies.length - 5;
          // Get max frequency for sorting display
          const maxFreq = problemTags.length > 0 ? Math.max(...problemTags.map(t => t.f)) : 0;

          return (
            <div key={p.id} className="table-row" style={{ animationDelay: `${i * 0.02}s` }}>
              <span className="row-id">{p.id}</span>
              <a className="row-title" href={p.url} target="_blank" rel="noopener noreferrer">
                {p.title}
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>
              <DifficultyBadge difficulty={p.difficulty} />
              <span className="row-acc">{p.acceptance}%</span>
              <span className="row-freq">{maxFreq > 0 ? `${maxFreq}%` : '—'}</span>
              <div className="company-pills">
                {uniqueCompanies.map(c => (
                  <button
                    key={c}
                    className={`company-pill ${c === selectedCompany ? 'active' : ''}`}
                    onClick={() => onCompanyClick(c)}
                  >
                    {c}
                  </button>
                ))}
                {remainingCount > 0 && <span className="more-pill">+{remainingCount}</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <span className="page-info">
            {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, problems.length)} of {problems.length}
          </span>
          <div className="page-controls">
            <button
              className="page-btn nav-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              aria-label="Previous page"
            >
              ←
            </button>
            {pageNumbers.map((pg, i) =>
              pg === 'ellipsis' ? (
                <span key={`e${i}`} className="page-ellipsis">…</span>
              ) : (
                <button
                  key={pg}
                  className={`page-btn ${currentPage === pg ? 'active' : ''}`}
                  onClick={() => setCurrentPage(pg)}
                >
                  {pg}
                </button>
              )
            )}
            <button
              className="page-btn nav-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              aria-label="Next page"
            >
              →
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .company-table {
          border-radius: var(--radius);
          overflow: hidden;
          margin-bottom: 32px;
        }
        .table-head {
          display: grid;
          grid-template-columns: 50px 1fr 90px 90px 60px 200px;
          padding: 0 24px 12px;
        }
        .table-head span {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 700;
          color: var(--ink-soft);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .table-body {
        }
        .table-row {
          display: grid;
          grid-template-columns: 50px 1fr 90px 90px 60px 200px;
          padding: 16px 24px;
          margin-bottom: 12px;
          align-items: center;
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          box-shadow: var(--nm-glass-out-sm);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          animation: rowIn 0.3s ease both;
        }
        .table-row:hover {
          transform: translateY(-2px);
          box-shadow: var(--nm-glass-out);
          background: var(--glass-bg-hover);
        }
        @keyframes rowIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .row-id {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
        }
        .row-title {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 500;
          color: #ffffff;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.15s;
        }
        .row-title:hover { color: var(--accent-blue); }
        .row-title svg { opacity: 0; transition: opacity 0.15s; color: var(--accent-blue); }
        .table-row:hover .row-title svg { opacity: 1; }
        
        .row-acc, .row-freq {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.7);
        }
        .company-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .company-pill {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          padding: 4px 8px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          color: #ffffff;
          cursor: pointer;
          transition: all 0.2s;
          text-transform: capitalize;
          white-space: nowrap;
        }
        .company-pill:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .company-pill.active {
          background: var(--accent-blue);
          color: #050a15;
          border-color: var(--accent-blue);
        }
        .more-pill {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          padding: 4px 6px;
          color: rgba(255, 255, 255, 0.5);
        }

        /* Pagination */
        .pagination {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          box-shadow: var(--nm-glass-out-sm);
        }
        .page-info {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.7);
        }
        .page-controls {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .page-btn {
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          min-width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: #ffffff;
          cursor: pointer;
          transition: all 0.2s;
        }
        .page-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.2);
        }
        .page-btn.active {
          background: var(--accent-blue);
          border-color: var(--accent-blue);
          color: #050a15;
        }
        .page-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .nav-btn {
          font-size: 15px;
        }
        .page-ellipsis {
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.5);
          padding: 0 4px;
          user-select: none;
        }

        @media (max-width: 768px) {
          .table-head, .table-row {
            grid-template-columns: 40px 1fr 70px;
          }
          .table-head span:nth-child(4),
          .table-head span:nth-child(5),
          .table-head span:nth-child(6),
          .table-row > *:nth-child(4),
          .table-row > *:nth-child(5),
          .table-row > *:nth-child(6) {
            display: none;
          }
          .pagination {
            flex-direction: column;
            gap: 10px;
          }
        }
      `}</style>
    </div>
  );
}
