'use client';

import Link from 'next/link';
import { useSession, signIn } from 'next-auth/react';

export default function Hero() {
  const { data: session } = useSession();

  return (
    <section className="hero">
      {/* Background decoration */}
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          The LeetCode tracker built for serious prep
        </div>

        <h1 className="hero-title">
          Track your grind.<br />
          <em>Own</em> the interview.
        </h1>

        <p className="hero-sub">
          Conquer the most important LeetCode problems with curated Vardaan articles,
          topic grouping, and a progress ring that keeps you accountable.
        </p>

        <div className="hero-actions">
          {session ? (
            <Link href="/tracker" className="btn-box-bordered">
              <span className="btn-text">Go to Tracker</span>
              <div className="btn-arrow-wrapper">
                <span className="btn-arrow">→</span>
              </div>
            </Link>
          ) : (
            <button onClick={() => signIn('google')} className="btn-google">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.842.6 c.87-3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continue with Google
            </button>
          )}
        </div>

        <p className="hero-note">
          ✦ No passwords. Google OAuth only. Free forever.
        </p>

        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-value">100</span>
            <span className="stat-label">Problems</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">15+</span>
            <span className="stat-label">Topics</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">25+</span>
            <span className="stat-label">Vardaan Links</span>
          </div>
        </div>
      </div>

      {/* Floating Card Preview */}
      <div className="hero-card-wrapper">
        <div className="hero-card">
          <div className="card-glow"></div>

          <div className="card-header">
            <div className="card-title-group">
              <h3>Blind 100</h3>
              <p>ARRAY & HASHING</p>
            </div>
            <div className="progress-ring">
              <svg viewBox="0 0 52 52">
                <circle className="ring-bg" cx="26" cy="26" r="22" />
                <circle className="ring-fill" cx="26" cy="26" r="22" />
              </svg>
              <div className="ring-text">
                <span className="ring-value">3</span>
                <span className="ring-total">/5</span>
              </div>
            </div>
          </div>

          <div className="card-items">
            <div className="card-item solved">
              <div className="item-check">✓</div>
              <span className="item-name">Two Sum</span>
              <span className="item-diff easy">Easy</span>
              <span className="item-vardaan">✦</span>
            </div>
            <div className="card-item solved">
              <div className="item-check">✓</div>
              <span className="item-name">Valid Anagram</span>
              <span className="item-diff easy">Easy</span>
              <span className="item-vardaan">🌀</span>
            </div>
            <div className="card-item solved">
              <div className="item-check">✓</div>
              <span className="item-name">Contains Duplicate</span>
              <span className="item-diff easy">Easy</span>
              <span className="item-vardaan">⚡</span>
            </div>
            <div className="card-item">
              <div className="item-check empty"></div>
              <span className="item-name">Group Anagrams</span>
              <span className="item-diff med">Medium</span>
              <span className="item-vardaan">🔥</span>
            </div>
            <div className="card-item">
              <div className="item-check empty"></div>
              <span className="item-name">Top K Frequent Elements</span>
              <span className="item-diff med">Medium</span>
              <span className="item-vardaan">🎯</span>
            </div>
          </div>

          <div className="card-footer">
            <span className="footer-label">Overall Progress</span>
            <div className="footer-bar">
              <div className="footer-fill"></div>
            </div>
            <span className="footer-percent">25%</span>
          </div>
        </div>

        {/* Floating elements */}
        <div className="float-element float-1">
          <span>📚</span>
        </div>
        <div className="float-element float-2">
          <span>🎯</span>
        </div>
      </div>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          padding: 120px 48px 80px;
          gap: 60px;
          position: relative;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
        }

        .hero-orb-1 {
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, var(--hazel-lt) 0%, transparent 70%);
          top: -200px;
          right: -100px;
        }

        .hero-orb-2 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(200,169,126,0.3) 0%, transparent 70%);
          bottom: -100px;
          left: -100px;
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(200,169,126,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,169,126,0.05) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 560px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--hazel-dk);
          background: rgba(200, 169, 126, 0.15);
          border: 1px solid rgba(200, 169, 126, 0.3);
          padding: 10px 18px;
          border-radius: 30px;
          margin-bottom: 28px;
        }

        .badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--hazel);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(44px, 6vw, 72px);
          font-weight: 500;
          line-height: 1.08;
          letter-spacing: -2px;
          margin-bottom: 24px;
          color: var(--ink);
        }

        .hero-title em {
          font-style: italic;
          color: var(--hazel-dk);
        }

        .hero-sub {
          font-size: 17px;
          font-weight: 300;
          line-height: 1.75;
          color: var(--ink-soft);
          margin-bottom: 36px;
          max-width: 480px;
        }

        .hero-actions {
          display: flex;
          gap: 14px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .btn-box-bordered {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          padding: 14px 24px 14px 32px;
          background: transparent;
          border: 1.5px solid var(--ink);
          border-radius: 999px;
          color: var(--ink);
          text-decoration: none;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .btn-box-bordered .btn-text {
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          font-weight: 500;
          letter-spacing: -0.01em;
          z-index: 1;
          transition: color 0.4s ease;
        }

        .btn-box-bordered .btn-arrow-wrapper {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--ink);
          color: var(--cream);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          z-index: 1;
          transition: all 0.4s ease;
        }

        .btn-box-bordered::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--ink);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
          z-index: 0;
        }

        .btn-box-bordered:hover {
          border-color: var(--ink);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(28, 26, 24, 0.15);
        }

        .btn-box-bordered:hover::before {
          transform: scaleX(1);
          transform-origin: left;
        }

        .btn-box-bordered:hover .btn-text {
          color: var(--cream);
        }

        .btn-box-bordered:hover .btn-arrow-wrapper {
          background: var(--cream);
          color: var(--ink);
          transform: rotate(-15deg) scale(1.05);
        }

        .btn-box-bordered .btn-arrow {
          transition: transform 0.3s ease;
        }

        .btn-box-bordered:hover .btn-arrow {
          transform: translateX(2px);
        }

        .btn-google {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 14px 28px;
          background: var(--white);
          border: 1.5px solid var(--border);
          border-radius: 14px;
          font-size: 15px;
          font-weight: 500;
          color: var(--ink);
          cursor: pointer;
          transition: all 0.25s;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }

        .btn-google:hover {
          border-color: var(--hazel);
          box-shadow: 0 8px 30px rgba(200,169,126,0.2);
          transform: translateY(-2px);
        }

        .hero-note {
          font-size: 12px;
          color: var(--ink-mute);
          font-family: 'DM Mono', monospace;
          letter-spacing: 0.05em;
        }

        .hero-stats {
          display: flex;
          align-items: center;
          gap: 32px;
          margin-top: 44px;
          padding-top: 32px;
          border-top: 1px solid var(--border);
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-value {
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          font-weight: 500;
          color: var(--ink);
          line-height: 1;
        }

        .stat-label {
          font-size: 11px;
          color: var(--ink-mute);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-family: 'DM Mono', monospace;
        }

        .stat-divider {
          width: 1px;
          height: 40px;
          background: var(--border);
        }

        /* Card Wrapper */
        .hero-card-wrapper {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 28px;
          width: 100%;
          max-width: 420px;
          box-shadow:
            0 25px 80px rgba(0,0,0,0.12),
            0 8px 30px rgba(160,120,80,0.15);
          position: relative;
          overflow: hidden;
          animation: floatCard 6s ease-in-out infinite;
        }

        @keyframes floatCard {
          0%, 100% { transform: translateY(0px) rotate(-0.5deg); }
          50% { transform: translateY(-15px) rotate(0.5deg); }
        }

        .card-glow {
          position: absolute;
          top: -50%;
          right: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(200,169,126,0.15) 0%, transparent 70%);
          pointer-events: none;
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          position: relative;
        }

        .card-title-group h3 {
          font-family: 'Playfair Display', serif;
          font-size: 22px;
          font-weight: 500;
          margin-bottom: 4px;
        }

        .card-title-group p {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          color: var(--ink-mute);
          text-transform: uppercase;
        }

        .progress-ring {
          position: relative;
          width: 60px;
          height: 60px;
        }

        .progress-ring svg {
          transform: rotate(-90deg);
          width: 60px;
          height: 60px;
        }

        .ring-bg {
          fill: none;
          stroke: var(--hazel-lt);
          stroke-width: 4;
        }

        .ring-fill {
          fill: none;
          stroke: var(--hazel);
          stroke-width: 4;
          stroke-linecap: round;
          stroke-dasharray: 138;
          stroke-dashoffset: 97;
          transition: stroke-dashoffset 1s ease;
        }

        .ring-text {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
        }

        .ring-value {
          font-family: 'DM Mono', monospace;
          font-size: 16px;
          font-weight: 600;
          color: var(--ink);
          line-height: 1;
        }

        .ring-total {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          color: var(--ink-mute);
        }

        .card-items {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 20px;
          position: relative;
        }

        .card-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: var(--cream);
          border-radius: 12px;
          transition: all 0.2s;
        }

        .card-item:hover {
          background: rgba(200,169,126,0.15);
        }

        .item-check {
          width: 20px;
          height: 20px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: white;
          background: var(--hazel);
          flex-shrink: 0;
        }

        .item-check.empty {
          background: transparent;
          border: 1.5px solid var(--border);
        }

        .item-name {
          font-size: 13px;
          font-weight: 500;
          color: var(--ink);
          flex: 1;
        }

        .card-item.solved .item-name {
          color: var(--ink-soft);
          text-decoration: line-through;
        }

        .item-diff {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          padding: 3px 8px;
          border-radius: 20px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .item-diff.easy {
          background: rgba(127,166,122,0.15);
          color: #4E7F4A;
        }

        .item-diff.med {
          background: rgba(200,169,126,0.2);
          color: #8A622A;
        }

        .item-vardaan {
          font-size: 12px;
          width: 24px;
          text-align: center;
        }

        .card-footer {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-top: 16px;
          border-top: 1px solid var(--border);
          position: relative;
        }

        .footer-label {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: var(--ink-mute);
        }

        .footer-bar {
          flex: 1;
          height: 6px;
          background: var(--hazel-lt);
          border-radius: 10px;
          overflow: hidden;
        }

        .footer-fill {
          height: 100%;
          width: 25%;
          background: linear-gradient(90deg, var(--hazel), var(--hazel-dk));
          border-radius: 10px;
          transition: width 1s ease;
        }

        .footer-percent {
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          color: var(--hazel-dk);
          font-weight: 500;
        }

        /* Floating elements */
        .float-element {
          position: absolute;
          width: 50px;
          height: 50px;
          background: var(--white);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
          animation: float 4s ease-in-out infinite;
        }

        .float-1 {
          top: 10%;
          right: 5%;
          animation-delay: 0s;
        }

        .float-2 {
          bottom: 15%;
          left: 0%;
          animation-delay: 1.5s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr;
            padding: 100px 24px 60px;
            gap: 50px;
          }
          .hero-card-wrapper {
            display: none;
          }
          .hero-content {
            max-width: 100%;
            text-align: center;
          }
          .hero-sub {
            max-width: 100%;
          }
          .hero-actions {
            justify-content: center;
          }
          .hero-stats {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
