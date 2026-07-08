export interface FilterOption<T> {
  label: string;
  value: T;
  className?: string; // Optional custom class for specific options
}

interface FilterTabsProps<T> {
  options: FilterOption<T>[];
  selectedValue: T;
  onChange: (val: T) => void;
  className?: string;
}

export default function FilterTabs<T extends string | number>({
  options,
  selectedValue,
  onChange,
  className = ""
}: FilterTabsProps<T>) {
  return (
    <div className={`filter-group ${className}`}>
      {options.map((opt) => (
        <button
          key={String(opt.value)}
          className={`filter-btn ${selectedValue === opt.value ? 'active' : ''} ${opt.className || ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}

      <style jsx>{`
        .filter-group {
          display: flex;
          gap: 6px;
          padding: 6px;
          background: var(--glass-bg);
          border-radius: 999px;
          border: 1px solid var(--glass-border);
          box-shadow: var(--nm-glass-in);
          flex-wrap: wrap;
        }

        .filter-btn {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid transparent;
          background: transparent;
          color: rgba(255, 255, 255, 0.7);
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .filter-btn:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.1);
        }

        .filter-btn.active {
          background: var(--accent-blue);
          color: #050a15;
          border-color: var(--accent-blue);
          box-shadow: var(--nm-glass-out-sm);
        }
        
        /* Specific diff modifiers to match previous style conventions if needed */
        .filter-btn.diff-easy.active { background: var(--easy); border-color: var(--easy); color: #050a15; }
        .filter-btn.diff-medium.active { background: var(--med); border-color: var(--med); color: #050a15; }
        .filter-btn.diff-hard.active { background: var(--hard); border-color: var(--hard); color: #050a15; }
        
        @media (max-width: 768px) {
          .filter-group {
            overflow-x: auto;
            justify-content: flex-start;
          }
          .filter-group::-webkit-scrollbar {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
