export default function DifficultyBadge({ difficulty, className = "" }: { difficulty: string; className?: string }) {
  const normalizedDiff = difficulty.toLowerCase();
  
  return (
    <span className={`diff-badge diff-${normalizedDiff} ${className}`}>
      {difficulty}
      <style jsx>{`
        .diff-badge {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .diff-easy { color: var(--easy); }
        .diff-medium, .diff-med { color: var(--med); }
        .diff-hard { color: var(--hard); }
      `}</style>
    </span>
  );
}
