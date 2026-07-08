'use client';

import { Problem } from '@/types';
import { getVardaanLink } from '@/lib/problems';
import DifficultyBadge from './ui/DifficultyBadge';

interface ProblemTableProps {
  groupedProblems: Record<string, Problem[]>;
  solved: Set<number>;
  onToggle: (id: number) => void;
  onOpenArticle: (problem: Problem) => void;
  isAuthenticated: boolean;
  showVardaanAndAction?: boolean;
}

export default function ProblemTable({ 
  groupedProblems, 
  solved, 
  onToggle, 
  onOpenArticle, 
  isAuthenticated, 
  showVardaanAndAction = true 
}: ProblemTableProps) {
  const topics = Object.keys(groupedProblems);

  if (topics.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px', color: 'var(--ink-soft)', fontFamily: "'DM Sans', sans-serif", fontSize: '16px' }}>
        No problems match your search.
      </div>
    );
  }

  return (
    <div id="sections">
      {topics.map((topic, si) => {
        const problems = groupedProblems[topic];
        const solvedCount = problems.filter(p => solved.has(p.id)).length;

        return (
          <div key={topic} style={{ marginBottom: '40px' }}>
            {/* Section Label */}
            <div className="section-label">
              <h2>{topic}</h2>
              <span className="count">{solvedCount}/{problems.length}</span>
              <div className="section-divider"></div>
            </div>

            {/* Table */}
            <div className="table-wrap">
              <div className={`table-head ${!showVardaanAndAction ? 'no-vardaan' : ''}`}>
                <span>Done</span>
                <span>Problem</span>
                {showVardaanAndAction && <span>Action</span>}
                <span>Difficulty</span>
                {showVardaanAndAction && <span>Vardaan</span>}
              </div>
              <div className="rows-scroll" id={`rows-${si}`}>
                {problems.map((p, pi) => {
                  const isSolved = solved.has(p.id);
                  const vardaan = getVardaanLink(p.id - 1);

                  return (
                    <div
                      key={p.id}
                      className="glass-row"
                      style={{ animationDelay: `${si * 0.04 + pi * 0.025}s` }}
                    >
                      {/* Checkbox */}
                      <div
                        className={`status-check ${isSolved ? 'done' : ''}`}
                        onClick={() => onToggle(p.id)}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.5">
                          <polyline points="1.5,6 4.5,9 10.5,3" />
                        </svg>
                      </div>

                      {/* Problem Name */}
                      <span className={`prob-name ${isSolved ? 'solved' : ''}`}>
                        {p.name}
                      </span>

                      {/* LeetCode Link */}
                      {showVardaanAndAction && (
                        <a
                          className="prob-link"
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15,3 21,3 21,9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                          Solve
                        </a>
                      )}

                      {/* Difficulty */}
                      <DifficultyBadge difficulty={p.diff} />

                      {/* Vardaan Link */}
                      {showVardaanAndAction && (
                        <button
                          className="vardaan-link"
                          onClick={() => onOpenArticle(p)}
                        >
                          <span className="vardaan-icon">✦</span>
                          {vardaan.label}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}

      <style jsx>{`
        .section-label {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .section-label h2 {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          font-weight: 700;
          color: var(--ink);
        }

        .section-label .count {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.8);
          color: var(--accent-blue);
          padding: 4px 12px;
          border-radius: 999px;
          box-shadow: var(--nm-glass-out-sm);
        }

        .section-divider {
          flex: 1;
          height: 1px;
          background: var(--glass-border);
        }

        .table-wrap {
          margin-bottom: 32px;
        }

        .table-head {
          display: grid;
          grid-template-columns: 60px 1fr 100px 100px 140px;
          padding: 0 24px 12px;
        }

        .table-head.no-vardaan {
          grid-template-columns: 60px 1fr 100px;
        }

        .table-head span {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 700;
          color: var(--ink-soft);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .glass-row {
          display: grid;
          grid-template-columns: 60px 1fr 100px 100px 140px;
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
        }
        
        .table-head.no-vardaan + .rows-scroll .glass-row {
          grid-template-columns: 60px 1fr 100px;
        }

        .glass-row:hover {
          transform: translateY(-2px);
          box-shadow: var(--nm-glass-out);
          background: var(--glass-bg-hover);
        }

        .status-check {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.8);
          box-shadow: var(--nm-glass-in);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s;
        }

        .status-check:hover {
          box-shadow: var(--nm-glass-out-sm);
        }

        .status-check svg {
          display: none;
        }

        .status-check.done {
          background: var(--accent-green);
          border-color: var(--accent-green);
          box-shadow: var(--nm-glass-out-sm);
        }

        .status-check.done svg {
          display: block;
        }

        .prob-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 500;
          color: var(--ink);
          transition: color 0.3s;
        }

        .prob-name.solved {
          color: var(--ink-mute);
          text-decoration: line-through;
          text-decoration-color: rgba(0,0,0,0.2);
        }

        .prob-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: var(--accent-blue);
          text-decoration: none;
          transition: color 0.2s;
        }

        .prob-link:hover {
          color: var(--ink);
        }

        .vardaan-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          color: var(--ink-soft);
          background: rgba(255, 255, 255, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.8);
          padding: 8px 12px;
          border-radius: 12px;
          box-shadow: var(--nm-glass-out-sm);
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .vardaan-icon {
          color: #D69E2E;
        }

        .vardaan-link:hover {
          background: #ffffff;
          color: var(--ink);
          box-shadow: var(--nm-glass-out);
        }

        .rows-scroll {
          max-height: 500px;
          overflow-y: auto;
          padding: 4px;
        }

        /* Custom Scrollbar */
        .rows-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .rows-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .rows-scroll::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }

        @media (max-width: 768px) {
          .table-head, .glass-row {
            grid-template-columns: 50px 1fr 80px;
            padding: 16px;
          }
          .table-head span:nth-child(4),
          .table-head span:nth-child(5),
          .glass-row > *:nth-child(4),
          .glass-row > *:nth-child(5) {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

