'use client';

interface ToastProps {
  message: string;
  show: boolean;
}

export default function Toast({ message, show }: ToastProps) {
  return (
    <div className={`toast ${show ? 'show' : ''}`}>
      {message}

      <style jsx>{`
        .toast {
          position: fixed;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%) translateY(16px);
          background: var(--ink);
          color: var(--cream);
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          padding: 11px 24px;
          border-radius: 40px;
          opacity: 0;
          transition: all 0.3s;
          pointer-events: none;
          z-index: 99;
          white-space: nowrap;
        }

        .toast.show {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      `}</style>
    </div>
  );
}
