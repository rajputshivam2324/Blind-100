'use client';

import { Problem } from '@/types';

interface ArticleModalProps {
  problem: Problem | null;
  onClose: () => void;
}

export default function ArticleModal({ problem, onClose }: ArticleModalProps) {
  if (!problem) return null;

  // Parse article content into sections
  const parseArticle = (article: string) => {
    const sections: { title: string; content: string }[] = [];
    const lines = article.split('\n');
    let currentTitle = '';
    let currentContent: string[] = [];

    lines.forEach(line => {
      if (line.startsWith('### ')) {
        if (currentTitle) {
          sections.push({ title: currentTitle, content: currentContent.join('\n').trim() });
        }
        currentTitle = line.replace('### ', '');
        currentContent = [];
      } else if (line.startsWith('**Optimal:**') || line.startsWith('**')) {
        if (!currentTitle) {
          currentTitle = 'Overview';
        }
        currentContent.push(line);
      } else if (line.startsWith('---')) {
        // Skip dividers
      } else if (line.trim()) {
        currentContent.push(line);
      }
    });

    if (currentTitle || currentContent.length) {
      sections.push({ title: currentTitle || 'Solution', content: currentContent.join('\n').trim() });
    }

    return sections;
  };

  const sections = parseArticle(problem.article);

  return (
    <>
      {/* Overlay */}
      <div className={`modal-overlay ${problem ? 'show' : ''}`} onClick={onClose} />

      {/* Modal */}
      <div className={`article-modal ${problem ? 'show' : ''}`}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-header-text">
            <span className="modal-topic">{problem.topic}</span>
            <h2>{problem.name}</h2>
            <span className={`modal-diff diff-${problem.diff}`}>{problem.diff}</span>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close modal">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Actions */}
        <div className="modal-actions">
          <a href={problem.link} target="_blank" rel="noopener noreferrer" className="action-btn primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15,3 21,3 21,9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            Solve on LeetCode
          </a>
        </div>

        {/* Content - Vardaan Article */}
        <div className="modal-content rows-scroll">
          <div className="article-intro animate-fade-up visible">
            <span className="intro-badge">
              <span className="sparkle">✦</span> Vardaan Article
            </span>
          </div>
          <div className="article-body">
            {sections.map((section, i) => (
              <div key={i} className="article-section animate-fade-up visible" style={{ animationDelay: `${i * 0.1}s` }}>
                <h3>{section.title}</h3>
                <div className="section-body">
                  {section.content.split('\n').map((line, j) => {
                    if (line.startsWith('- ')) {
                      return <li key={j} className="custom-list-item"><span className="bullet"></span>{line.slice(2)}</li>;
                    }
                    if (line.startsWith('*') && !line.startsWith('**')) {
                      return <p key={j} className="custom-italic">{line}</p>;
                    }
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <p key={j} className="custom-bold">{line.replace(/\*\*/g, '')}</p>;
                    }
                    return line ? <p key={j} className="standard-text">{line}</p> : <div key={j} className="spacer" />;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div >

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(20, 18, 16, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 100;
          opacity: 0;
          transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .modal-overlay.show {
          opacity: 1;
        }

        .article-modal {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          max-width: 50vw; /* 50% on desktop */
          min-width: 650px;
          background: var(--white);
          z-index: 101;
          transform: translateX(100%);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease;
          overflow: hidden; /* use custom scrollbar on content */
          display: flex;
          flex-direction: column;
          box-shadow: -20px 0 60px rgba(0, 0, 0, 0.15);
        }

        .article-modal.show {
          transform: translateX(0);
        }

        .modal-header {
          padding: 32px 40px;
          border-bottom: 1px solid rgba(221, 208, 188, 0.3);
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          background: rgba(253, 250, 246, 0.9);
          backdrop-filter: blur(12px);
          z-index: 10;
        }

        .modal-header-text {
          flex: 1;
        }

        .modal-topic {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--hazel-dk);
          display: block;
          margin-bottom: 8px;
        }

        .modal-header h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 32px;
          font-weight: 600;
          margin: 0 0 12px 0;
          color: var(--ink);
          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        .modal-diff {
          display: inline-flex;
          align-items: center;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 999px;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.5);
        }

        .diff-easy {
          background: rgba(127,166,122,.15);
          color: #4E7F4A;
        }

        .diff-med {
          background: rgba(200,169,126,.15);
          color: #8A622A;
        }

        .diff-hard {
          background: rgba(196,122,106,.15);
          color: #9B4035;
        }

        .close-btn {
          background: var(--cream);
          border: 1px solid var(--border);
          border-radius: 50%;
          cursor: pointer;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--ink-soft);
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
          flex-shrink: 0;
        }

        .close-btn:hover {
          color: var(--ink);
          background: #E8D5B8;
          transform: rotate(90deg) scale(1.05);
          border-color: var(--hazel-dk);
        }

        .modal-actions {
          padding: 16px 40px;
          display: flex;
          gap: 16px;
          border-bottom: 1px solid rgba(221, 208, 188, 0.3);
          background: var(--cream);
        }

        .action-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 12px;
          font-family: 'Outfit', sans-serif;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        .action-btn.primary {
          background: linear-gradient(135deg, var(--ink) 0%, #3a3632 100%);
          color: var(--cream);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .action-btn.primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(28, 26, 24, 0.2);
          background: linear-gradient(135deg, #3a3632 0%, var(--ink) 100%);
        }

        .modal-content {
          padding: 40px;
          flex: 1;
          overflow-y: auto;
          scroll-behavior: smooth;
        }

        .article-intro {
          margin-bottom: 32px;
        }

        .intro-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--hazel-dk);
          background: linear-gradient(135deg, rgba(200, 169, 126, 0.1) 0%, rgba(200, 169, 126, 0.2) 100%);
          padding: 8px 16px;
          border-radius: 999px;
          box-shadow: 0 4px 12px rgba(200, 169, 126, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.5);
          border: 1px solid rgba(200, 169, 126, 0.3);
        }

        .sparkle {
          color: var(--hazel);
          font-size: 14px;
          animation: sparkle 2s infinite ease-in-out alternate;
        }

        @keyframes sparkle {
          0% { transform: scale(0.8) rotate(0deg); opacity: 0.7; }
          100% { transform: scale(1.1) rotate(15deg); opacity: 1; color: var(--hazel-dk); }
        }

        .article-body {
          max-width: 720px;
          margin: 0 auto;
        }

        .article-section {
          margin-bottom: 40px;
        }

        .article-section h3 {
          font-family: 'Outfit', sans-serif;
          font-size: 22px;
          font-weight: 600;
          color: var(--ink);
          margin-bottom: 24px;
          padding-bottom: 12px;
          border-bottom: 2px solid rgba(200, 169, 126, 0.2);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .article-section h3::before {
          content: '';
          display: block;
          width: 8px;
          height: 8px;
          background: var(--hazel);
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(200, 169, 126, 0.5);
        }

        .section-body {
          font-family: 'DM Sans', sans-serif;
          font-size: 17px;
          line-height: 1.8;
          color: #3b3633;
          letter-spacing: 0.02em;
        }

        .standard-text {
          margin-bottom: 18px;
        }

        .spacer {
          height: 16px;
        }

        .custom-list-item {
          margin-left: 12px;
          margin-bottom: 14px;
          list-style-type: none;
          position: relative;
          padding-left: 28px;
          background: rgba(245, 239, 230, 0.4);
          padding-top: 8px;
          padding-bottom: 8px;
          padding-right: 16px;
          border-radius: 8px;
          transition: background 0.3s ease;
        }

        .custom-list-item:hover {
          background: rgba(245, 239, 230, 0.8);
        }

        .bullet {
          position: absolute;
          left: 10px;
          top: 15px;
          width: 6px;
          height: 6px;
          background: var(--hazel);
          border-radius: 50%;
        }

        .custom-italic {
          font-style: italic;
          color: var(--ink-soft);
          background: linear-gradient(90deg, rgba(200, 169, 126, 0.1) 0%, rgba(200, 169, 126, 0) 100%);
          border-left: 3px solid var(--hazel-lt);
          padding: 12px 16px;
          border-radius: 0 8px 8px 0;
          margin: 20px 0;
          font-size: 16px;
        }

        .custom-bold {
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          color: var(--ink);
          background: rgba(200, 169, 126, 0.15);
          padding: 16px 20px;
          border-radius: 12px;
          margin: 24px 0;
          border: 1px solid rgba(200, 169, 126, 0.3);
          box-shadow: 0 4px 15px rgba(200, 169, 126, 0.05);
          position: relative;
          overflow: hidden;
        }

        .custom-bold::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: var(--hazel);
        }

        /* Scrollbar styles for the modal content */
        .rows-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .rows-scroll::-webkit-scrollbar-track {
          background: rgba(245, 239, 230, 0.5);
          border-radius: 10px;
        }
        .rows-scroll::-webkit-scrollbar-thumb {
          background: var(--border);
          border-radius: 10px;
          border: 2px solid var(--white);
        }
        .rows-scroll::-webkit-scrollbar-thumb:hover {
          background: var(--hazel-dk);
        }

        @media (max-width: 1200px) {
          .article-modal {
            min-width: 500px;
          }
        }

        @media (max-width: 768px) {
          .article-modal {
            max-width: 100vw;
            min-width: 100vw;
          }
          .modal-header {
            padding: 24px;
          }
          .modal-actions {
            padding: 16px 24px;
          }
          .modal-content {
            padding: 24px;
          }
        }
      `}</style>
    </>
  );
}
