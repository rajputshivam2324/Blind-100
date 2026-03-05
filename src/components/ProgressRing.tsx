'use client';

import { useEffect, useState } from 'react';

interface ProgressRingProps {
  solved: number;
  total: number;
  easy: number;
  med: number;
  hard: number;
}

export default function ProgressRing({ solved, total, easy, med, hard }: ProgressRingProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const radius = 39;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (solved / total) * circumference;

  return (
    <div className="progress-block">
      <div className="progress-stats">
        <div className="stat-pill">
          <span className="dot dot-easy"></span>
          Easy · <b>{easy}</b>
        </div>
        <div className="stat-pill">
          <span className="dot dot-med"></span>
          Medium · <b>{med}</b>
        </div>
        <div className="stat-pill">
          <span className="dot dot-hard"></span>
          Hard · <b>{hard}</b>
        </div>
      </div>
      <div className="ring-wrap">
        <svg width="88" height="88" viewBox="0 0 88 88">
          <circle
            className="ring-bg"
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke="var(--hazel-lt)"
            strokeWidth="5"
          />
          <circle
            className="ring-fill"
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            stroke="var(--hazel)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={mounted ? offset : circumference}
          />
        </svg>
        <div className="ring-label">
          <span>{solved}</span>
          <span>/ {total}</span>
        </div>
      </div>

      <style jsx>{`
        .progress-block {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .progress-stats {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .stat-pill {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 12px;
          color: var(--ink-soft);
        }

        .stat-pill b {
          color: var(--ink);
        }

        .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .dot-easy {
          background: var(--easy);
        }

        .dot-med {
          background: var(--med);
        }

        .dot-hard {
          background: var(--hard);
        }

        .ring-wrap {
          position: relative;
          width: 88px;
          height: 88px;
        }

        .ring-wrap svg {
          transform: rotate(-90deg);
        }

        .ring-fill {
          transition: stroke-dashoffset 1.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .ring-label {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .ring-label span:first-child {
          font-family: 'DM Mono', monospace;
          font-size: 20px;
          line-height: 1;
        }

        .ring-label span:last-child {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          color: var(--ink-soft);
        }
      `}</style>
    </div>
  );
}
