'use client';

import { FilterType } from '@/types';
import SearchInput from './ui/SearchInput';
import FilterTabs, { FilterOption } from './ui/FilterTabs';

type DifficultyFilter = 'all' | 'easy' | 'medium' | 'hard';

interface SearchFiltersProps {
  query: string;
  setQuery: (q: string) => void;
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  diffFilter: DifficultyFilter;
  setDiffFilter: (d: DifficultyFilter) => void;
}

export default function SearchFilters({
  query, setQuery, filter, setFilter, diffFilter, setDiffFilter
}: SearchFiltersProps) {
  const progressOptions: FilterOption<FilterType>[] = [
    { label: 'All', value: 'all' },
    { label: 'Todo', value: 'todo' },
    { label: 'Solved', value: 'solved' },
  ];

  const diffOptions: FilterOption<DifficultyFilter>[] = [
    { label: 'All', value: 'all' },
    { label: 'Easy', value: 'easy', className: 'diff-easy' },
    { label: 'Medium', value: 'medium', className: 'diff-medium' },
    { label: 'Hard', value: 'hard', className: 'diff-hard' },
  ];

  return (
    <div className="filters-bar">
      <SearchInput 
        value={query} 
        onChange={setQuery} 
        placeholder="Search topics or problems..." 
      />

      <div className="filter-row">
        <FilterTabs 
          options={progressOptions} 
          selectedValue={filter} 
          onChange={setFilter} 
        />
        <FilterTabs 
          options={diffOptions} 
          selectedValue={diffFilter} 
          onChange={setDiffFilter} 
        />
      </div>

      <style jsx>{`
        .filters-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 40px;
          padding: 16px;
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--glass-border);
          border-radius: 24px;
          box-shadow: var(--nm-glass-out);
        }

        .filter-row {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .filters-bar {
            flex-direction: column;
            border-radius: 32px;
            padding: 24px;
            align-items: stretch;
          }
          .filter-row {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
