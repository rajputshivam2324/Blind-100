'use client';

import { Problem } from '@/types';
import { useMemo } from 'react';

interface ArticleModalProps {
  problem: Problem | null;
  onClose: () => void;
}

export default function ArticleModal({ problem, onClose }: ArticleModalProps) {
  // Parse article content into sections — memoized to avoid re-parsing on every render
  const sections = useMemo(() => {
    if (!problem) return [];

    const article = problem.article;
    const result: { title: string; content: string; isCode?: boolean }[] = [];
    const lines = article.split('\n');
    let currentTitle = '';
    let currentContent: string[] = [];
    let inCodeBlock = false;

    lines.forEach(line => {
      if (line.startsWith('```') && !inCodeBlock) {
        inCodeBlock = true;
        currentContent.push(line);
      } else if (line.startsWith('```') && inCodeBlock) {
        inCodeBlock = false;
        currentContent.push(line);
      } else if (line.startsWith('### ') && !inCodeBlock) {
        if (currentTitle || currentContent.length) {
          result.push({ title: currentTitle, content: currentContent.join('\n').trim() });
        }
        currentTitle = line.replace('### ', '');
        currentContent = [];
      } else if ((line.startsWith('**Optimal:**') || line.startsWith('**')) && !currentTitle) {
        currentTitle = 'Overview';
        currentContent.push(line);
      } else if (line.startsWith('---') && !inCodeBlock) {
        // Skip dividers
      } else if (line.trim() || inCodeBlock) {
        currentContent.push(line);
      }
    });

    if (currentTitle || currentContent.length) {
      result.push({ title: currentTitle || 'Solution', content: currentContent.join('\n').trim() });
    }

    return result;
  }, [problem]);

  if (!problem) return null;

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
                    if (line.startsWith('```')) {
                      return null; // code fence markers handled below
                    }
                    const parseBold = (text: string) => text.replace(/\*\*(.*?)\*\*/g, '<strong style="color: #90cdf4; font-weight: 600;">$1</strong>');
                    
                    if (line.startsWith('- ')) {
                      return <li key={j} className="custom-list-item"><span className="bullet"></span><span dangerouslySetInnerHTML={{ __html: parseBold(line.slice(2)) }} /></li>;
                    }
                    if (line.startsWith('*') && !line.startsWith('**')) {
                      return <p key={j} className="custom-italic" dangerouslySetInnerHTML={{ __html: parseBold(line.slice(1).trim()) }}></p>;
                    }
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <p key={j} className="custom-bold">{line.replace(/\*\*/g, '')}</p>;
                    }
                    return line ? <p key={j} className="standard-text" dangerouslySetInnerHTML={{ __html: parseBold(line) }} /> : <div key={j} className="spacer" />;
                  })}
                  {/* Render code blocks */}
                  {section.content.includes('```') && (() => {
                    const codeMatch = section.content.match(/```[\s\S]*?\n([\s\S]*?)```/);
                    if (codeMatch) {
                      return <pre key="code" className="code-block"><code>{codeMatch[1].trim()}</code></pre>;
                    }
                    return null;
                  })()}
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
          background: rgba(5, 10, 21, 0.4);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          z-index: 1001;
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
          max-width: 50vw;
          min-width: 650px;
          background: rgba(10, 15, 30, 0.5);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-left: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 1002;
          transform: translateX(100%);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: -20px 0 60px rgba(0, 0, 0, 0.5);
        }

        .article-modal.show {
          transform: translateX(0);
        }

        .modal-header {
          padding: 32px 40px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          background: transparent;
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
          color: #90cdf4;
          display: block;
          margin-bottom: 8px;
        }

        .modal-header h2 {
          font-family: 'Outfit', sans-serif;
          font-size: 32px;
          font-weight: 700;
          margin: 0 0 12px 0;
          color: #ffffff;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        .modal-diff {
          display: inline-flex;
          align-items: center;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }

        .diff-easy { color: #68D391; background: rgba(104, 211, 145, 0.15); border: 1px solid rgba(104, 211, 145, 0.3); }
        .diff-med { color: #F6AD55; background: rgba(246, 173, 85, 0.15); border: 1px solid rgba(246, 173, 85, 0.3); }
        .diff-hard { color: #FC8181; background: rgba(252, 129, 129, 0.15); border: 1px solid rgba(252, 129, 129, 0.3); }

        .close-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          cursor: pointer;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.6);
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
          flex-shrink: 0;
        }

        .close-btn:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.15);
          transform: rotate(90deg) scale(1.05);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .modal-actions {
          padding: 16px 40px;
          display: flex;
          gap: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(0, 0, 0, 0.2);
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
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .action-btn.primary {
          background: #ffffff;
          color: #050a15;
          border: none;
        }

        .action-btn.primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(255, 255, 255, 0.2);
          background: #f0f4f8;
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
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #90cdf4;
          background: rgba(144, 205, 244, 0.1);
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid rgba(144, 205, 244, 0.3);
          box-shadow: 0 0 10px rgba(144, 205, 244, 0.1);
        }

        .sparkle {
          color: #90cdf4;
          font-size: 14px;
          animation: sparkle 2s infinite ease-in-out alternate;
        }

        @keyframes sparkle {
          0% { transform: scale(0.8) rotate(0deg); opacity: 0.7; }
          100% { transform: scale(1.1) rotate(15deg); opacity: 1; color: #ffffff; }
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
          color: #ffffff;
          margin-bottom: 24px;
          padding-bottom: 12px;
          border-bottom: 2px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .article-section h3::before {
          content: '';
          display: block;
          width: 8px;
          height: 8px;
          background: #90cdf4;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(144, 205, 244, 0.5);
        }

        .section-body {
          font-family: 'DM Sans', sans-serif;
          font-size: 17px;
          line-height: 1.8;
          color: rgba(255, 255, 255, 0.85);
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
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 10px;
          padding-bottom: 10px;
          padding-right: 16px;
          border-radius: 8px;
          transition: background 0.3s ease;
        }

        .custom-list-item:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .bullet {
          position: absolute;
          left: 10px;
          top: 17px;
          width: 6px;
          height: 6px;
          background: #90cdf4;
          border-radius: 50%;
          box-shadow: 0 0 5px rgba(144, 205, 244, 0.6);
        }

        .custom-italic {
          font-style: italic;
          color: rgba(255, 255, 255, 0.7);
          background: linear-gradient(90deg, rgba(144, 205, 244, 0.05) 0%, transparent 100%);
          border-left: 3px solid #2b6cb0;
          padding: 12px 16px;
          border-radius: 0 8px 8px 0;
          margin: 20px 0;
          font-size: 16px;
        }

        .custom-bold {
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          color: #ffffff;
          background: rgba(43, 108, 176, 0.15);
          padding: 16px 20px;
          border-radius: 12px;
          margin: 24px 0;
          border: 1px solid rgba(43, 108, 176, 0.3);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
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
          background: #90cdf4;
        }

        .code-block {
          background: #000000;
          color: #e2e8f0;
          padding: 20px 24px;
          border-radius: 12px;
          font-family: 'DM Mono', monospace;
          font-size: 14px;
          line-height: 1.7;
          overflow-x: auto;
          margin: 20px 0;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 2px 10px rgba(0,0,0,0.5);
        }

        .code-block code {
          white-space: pre;
        }

        .rows-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .rows-scroll::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
        }
        .rows-scroll::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .rows-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.4);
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
