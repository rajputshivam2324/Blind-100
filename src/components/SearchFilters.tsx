'use client';

import { FilterType } from '@/types';

interface SearchFiltersProps {
  query: string;
  setQuery: (q: string) => void;
  filter: FilterType;
  setFilter: (f: FilterType) => void;
}

export default function SearchFilters({ query, setQuery, filter, setFilter }: SearchFiltersProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Todo', value: 'todo' },
    { label: 'Solved', value: 'solved' },
  ];

  return (
    <div className="controls">
      <div className="search-wrap">
        <svg className="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          id="search"
          placeholder="Search problems…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {filters.map((f) => (
        <button
          key={f.value}
          className={`filter-btn ${filter === f.value ? 'active' : ''}`}
          onClick={() => setFilter(f.value)}
        >
          {f.label}
        </button>
      ))}

      <style jsx>{`
        .controls {
          display: flex;
          gap: 10px;
          margin-bottom: 28px;
          align-items: center;
          flex-wrap: wrap;
        }

        .search-wrap {
          position: relative;
          flex: 1;
          min-width: 200px;
        }

        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--ink-soft);
          pointer-events: none;
        }

        .search-wrap input {
          width: 100%;
          padding: 11px 16px 11px 40px;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: var(--ink);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .search-wrap input::placeholder {
          color: var(--ink-soft);
          font-weight: 300;
        }

        .search-wrap input:focus {
          border-color: var(--hazel);
          box-shadow: 0 0 0 3px rgba(200,169,126,.15);
        }

        .filter-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 11px 16px;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: var(--ink-soft);
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .filter-btn:hover {
          border-color: var(--hazel);
          color: var(--ink);
        }

        .filter-btn.active {
          background: var(--hazel);
          border-color: var(--hazel);
          color: var(--white);
        }
      `}</style>
    </div>
  );
}
