'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { Timeframe, CompanyDifficulty } from '@/types';
import SearchInput from './ui/SearchInput';
import FilterTabs, { FilterOption } from './ui/FilterTabs';

interface CompanyFiltersProps {
  companies: string[];
  selectedCompany: string;
  setSelectedCompany: (c: string) => void;
  timeframe: Timeframe | 'all';
  setTimeframe: (t: Timeframe | 'all') => void;
  difficulty: CompanyDifficulty;
  setDifficulty: (d: CompanyDifficulty) => void;
  query: string;
  setQuery: (q: string) => void;
}

export default function CompanyFilters({
  companies, selectedCompany, setSelectedCompany,
  timeframe, setTimeframe, difficulty, setDifficulty,
  query, setQuery
}: CompanyFiltersProps) {
  const [companySearch, setCompanySearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredCompanies = useMemo(() => {
    if (!companySearch) return companies;
    return companies.filter(c => c.toLowerCase().includes(companySearch.toLowerCase()));
  }, [companies, companySearch]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const timeframes: FilterOption<Timeframe | 'all'>[] = [
    { label: 'All Time', value: 'all' },
    { label: '30 Days', value: 'thirty-days' },
    { label: '3 Months', value: 'three-months' },
    { label: '6 Months', value: 'six-months' },
    { label: '6+ Months', value: 'more-than-six-months' },
  ];

  const difficulties: FilterOption<CompanyDifficulty>[] = [
    { label: 'All', value: 'all' },
    { label: 'Easy', value: 'Easy', className: 'diff-easy' },
    { label: 'Medium', value: 'Medium', className: 'diff-medium' },
    { label: 'Hard', value: 'Hard', className: 'diff-hard' },
  ];

  return (
    <div className="company-filters">
      <SearchInput value={query} onChange={setQuery} placeholder="Search problems..." />

      {/* Company Dropdown */}
      <div className="company-select" ref={dropdownRef}>
        <button className="select-btn" onClick={() => setShowDropdown(!showDropdown)}>
          <span>{selectedCompany || 'Select Company'}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6,9 12,15 18,9"/></svg>
        </button>
        {showDropdown && (
          <div className="dropdown">
            <input
              type="text"
              className="dropdown-search"
              placeholder="Search companies…"
              value={companySearch}
              onChange={e => setCompanySearch(e.target.value)}
              autoFocus
            />
            <div className="dropdown-list">
              <div className={`dropdown-item ${!selectedCompany ? 'active' : ''}`} onClick={() => { setSelectedCompany(''); setShowDropdown(false); }}>
                All Companies
              </div>
              {filteredCompanies.slice(0, 100).map(c => (
                <div key={c} className={`dropdown-item ${selectedCompany === c ? 'active' : ''}`} onClick={() => { setSelectedCompany(c); setShowDropdown(false); setCompanySearch(''); }}>
                  {c}
                </div>
              ))}
              {filteredCompanies.length > 100 && (
                <div className="dropdown-hint">
                  +{filteredCompanies.length - 100} more — type to search
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <FilterTabs options={timeframes} selectedValue={timeframe} onChange={setTimeframe} />
      <FilterTabs options={difficulties} selectedValue={difficulty} onChange={setDifficulty} />

      <style jsx>{`
        .company-filters {
          display: flex;
          gap: 10px;
          margin-bottom: 28px;
          align-items: center;
          flex-wrap: wrap;
        }

        .company-select {
          position: relative;
        }
        
        .select-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 16px;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius);
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: #ffffff;
          cursor: pointer;
          transition: border-color 0.2s;
          white-space: nowrap;
          min-width: 160px;
          justify-content: space-between;
        }
        
        .select-btn:hover { border-color: var(--accent-blue); }
        
        .dropdown {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          min-width: 240px;
          background: var(--bg-color);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
          z-index: 50;
          overflow: hidden;
        }
        
        .dropdown-search {
          width: 100%;
          padding: 10px 14px;
          border: none;
          border-bottom: 1px solid var(--glass-border);
          background: transparent;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: #ffffff;
          outline: none;
        }
        
        .dropdown-search::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }
        
        .dropdown-list {
          max-height: 240px;
          overflow-y: auto;
        }
        
        .dropdown-item {
          padding: 8px 14px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.8);
          cursor: pointer;
          transition: background 0.15s;
          text-transform: capitalize;
        }
        
        .dropdown-item:hover { background: rgba(255, 255, 255, 0.1); color: #ffffff; }
        .dropdown-item.active { background: rgba(43, 108, 176, 0.3); color: var(--accent-blue); font-weight: 500; }
        
        .dropdown-hint {
          padding: 10px 14px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.4);
          text-align: center;
          border-top: 1px solid var(--glass-border);
          background: rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 768px) {
          .company-filters { flex-direction: column; align-items: stretch; }
          .company-select { width: 100%; }
          .select-btn { width: 100%; }
          .dropdown { width: 100%; }
        }
      `}</style>
    </div>
  );
}
