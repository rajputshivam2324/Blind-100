'use client';

import { Problem } from '@/types';
import { getVardaanLink } from '@/lib/problems';

interface ProblemTableProps {
  groupedProblems: Record<string, Problem[]>;
  solved: Set<number>;
  onToggle: (id: number) => void;
  onOpenArticle: (problem: Problem) => void;
}

export default function ProblemTable({ groupedProblems, solved, onToggle, onOpenArticle }: ProblemTableProps) {
  const topics = Object.keys(groupedProblems);

  if (topics.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px', color: 'var(--ink-soft)', fontFamily: "'DM Mono', monospace", fontSize: '14px' }}>
        No problems match.
      </div>
    );
  }

  return (
    <div id="sections">
      {topics.map((topic, si) => {
        const problems = groupedProblems[topic];
        const solvedCount = problems.filter(p => solved.has(p.id)).length;

        return (
          <div key={topic} style={{ marginBottom: '28px' }}>
            {/* Section Label */}
            <div className="section-label">
              <h2>{topic}</h2>
              <span className="count">{solvedCount}/{problems.length}</span>
              <div className="section-divider"></div>
            </div>

            {/* Table */}
            <div className="table-wrap">
              <div className="table-head">
                <span>Done</span>
                <span>Problem</span>
                <span>Link</span>
                <span>Difficulty</span>
                <span>Vardaan ✦</span>
              </div>
              <div className="rows-scroll" id={`rows-${si}`}>
                {problems.map((p, pi) => {
                  const isSolved = solved.has(p.id);
                  const vardaan = getVardaanLink(p.id - 1);

                  return (
                    <div
                      key={p.id}
                      className="problem-row"
                      style={{ animationDelay: `${si * 0.04 + pi * 0.025}s` }}
                    >
                      {/* Checkbox */}
                      <div
                        className={`status-check ${isSolved ? 'done' : ''}`}
                        onClick={() => onToggle(p.id)}
                      >
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.5">
                          <polyline points="1.5,6 4.5,9 10.5,3" />
                        </svg>
                      </div>

                      {/* Problem Name */}
                      <span className={`prob-name ${isSolved ? 'solved' : ''}`}>
                        {p.name}
                      </span>

                      {/* LeetCode Link */}
                      <a
                        className="prob-link"
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15,3 21,3 21,9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        Solve
                      </a>

                      {/* Difficulty */}
                      <span className={`diff-badge diff-${p.diff}`}>
                        {p.diff}
                      </span>

                      {/* Vardaan Link */}
                      <button
                        className="vardaan-link"
                        onClick={() => onOpenArticle(p)}
                      >
                        {vardaan.label}
                      </button>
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
          gap: 10px;
          margin-bottom: 12px;
        }

        .section-label h2 {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--ink-soft);
        }

        .section-label .count {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          background: var(--hazel-lt);
          color: var(--hazel-dk);
          padding: 2px 8px;
          border-radius: 20px;
        }

        .section-divider {
          flex: 1;
          height: 1px;
          background: var(--border);
        }

        .table-wrap {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          margin-bottom: 28px;
        }

        .table-head {
          display: grid;
          grid-template-columns: 44px 1fr 76px 96px 130px;
          padding: 10px 20px;
          background: var(--hazel-lt);
          border-bottom: 1px solid var(--border);
        }

        .table-head span {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--ink-soft);
        }

        .problem-row {
          display: grid;
          grid-template-columns: 44px 1fr 76px 96px 130px;
          padding: 13px 20px;
          border-bottom: 1px solid var(--border);
          align-items: center;
          transition: background 0.15s;
          animation: rowIn 0.4s ease both;
        }

        .problem-row:last-child {
          border-bottom: none;
        }

        .problem-row:hover {
          background: #FAF6F0;
        }

        @keyframes rowIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .status-check {
          width: 20px;
          height: 20px;
          border: 1.5px solid var(--border);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          background: transparent;
        }

        .status-check:hover {
          border-color: var(--hazel);
        }

        .status-check.done {
          background: var(--hazel);
          border-color: var(--hazel);
        }

        .status-check svg {
          display: none;
        }

        .status-check.done svg {
          display: block;
        }

        .prob-name {
          font-size: 14px;
          font-weight: 400;
          color: var(--ink);
        }

        .prob-name.solved {
          text-decoration: line-through;
          color: var(--ink-soft);
        }

        .prob-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          color: var(--hazel-dk);
          text-decoration: none;
          font-family: 'DM Mono', monospace;
          transition: color 0.15s;
        }

        .prob-link:hover {
          color: var(--ink);
        }

        .diff-badge {
          display: inline-block;
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: 20px;
        }

        .diff-easy {
          background: rgba(127,166,122,.15);
          color: #4E7F4A;
        }

        .diff-med {
          background: rgba(200,169,126,.2);
          color: #8A622A;
        }

        .diff-hard {
          background: rgba(196,122,106,.15);
          color: #9B4035;
        }

        .vardaan-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-family: 'DM Mono', monospace;
          color: var(--hazel-dk);
          text-decoration: none;
          padding: 4px 10px;
          border: 1px dashed var(--hazel);
          border-radius: 6px;
          background: rgba(200,169,126,.07);
          transition: all 0.22s;
          cursor: pointer;
          white-space: nowrap;
          max-width: 120px;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .vardaan-link:hover {
          background: var(--hazel);
          color: var(--white);
          border-style: solid;
          transform: scale(1.05);
          box-shadow: 0 4px 14px rgba(160,120,80,.3);
        }

        .rows-scroll {
          max-height: 440px;
          overflow-y: auto;
        }

        @media (max-width: 768px) {
          .table-head, .problem-row {
            grid-template-columns: 40px 1fr 80px;
          }
          .table-head span:nth-child(4),
          .table-head span:nth-child(5),
          .problem-row > *:nth-child(4),
          .problem-row > *:nth-child(5) {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
