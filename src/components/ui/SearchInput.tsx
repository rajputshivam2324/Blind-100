export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  className = ""
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={`search-wrap ${className}`}>
      <span className="search-icon">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </span>
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <style jsx>{`
        .search-wrap {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          border-radius: 999px;
          padding: 12px 24px 12px 40px;
          box-shadow: var(--nm-glass-in);
          transition: all 0.3s;
          min-width: 180px;
        }

        .search-wrap:focus-within {
          border-color: var(--accent-blue);
          box-shadow: 0 0 0 2px rgba(144, 205, 244, 0.2), var(--nm-glass-in);
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255, 255, 255, 0.6);
          pointer-events: none;
          display: flex;
        }

        .search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: var(--ink);
          width: 100%;
        }

        .search-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </div>
  );
}
