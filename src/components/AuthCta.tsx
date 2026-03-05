'use client';

import { signIn } from 'next-auth/react';

export default function AuthCta() {
  return (
    <section className="auth-section">
      <div className="auth-container">
        <div className="auth-card">
          {/* Background decoration */}
          <div className="auth-bg-glow"></div>
          <div className="auth-bg-pattern"></div>

          <div className="auth-content">
            <span className="auth-eyebrow">
              <span className="eyebrow-dot"></span>
              Ready to start?
            </span>
            <h2 className="auth-title">
              The grind starts<br />
              <em>with one click.</em>
            </h2>
            <p className="auth-desc">
              Join developers who track their LeetCode progress with purpose — not panic.
            </p>
          </div>

          <div className="auth-actions">
            <button onClick={() => signIn('google')} className="auth-btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            <div className="auth-secure">
              <span className="secure-icon">🔒</span>
              <span className="secure-text">OAuth 2.0 · No passwords stored · Free forever</span>
            </div>
          </div>

          {/* Floating badges */}
          <div className="auth-badge badge-1">
            <span>🚀</span> 100 Problems
          </div>
          <div className="auth-badge badge-2">
            <span>✦</span> Vardaan
          </div>
        </div>
      </div>

      <style jsx>{`
        .auth-section {
          padding: 40px 24px 100px;
        }

        .auth-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .auth-card {
          background: linear-gradient(145deg, var(--ink) 0%, #2d2a26 100%);
          border-radius: 32px;
          padding: 64px;
          position: relative;
          overflow: hidden;
        }

        .auth-bg-glow {
          position: absolute;
          top: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(200,169,126,0.3) 0%, transparent 70%);
          pointer-events: none;
        }

        .auth-bg-pattern {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 20% 80%, rgba(200,169,126,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(200,169,126,0.08) 0%, transparent 40%);
          pointer-events: none;
        }

        .auth-content {
          position: relative;
          z-index: 1;
          margin-bottom: 40px;
        }

        .auth-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--hazel);
          margin-bottom: 16px;
        }

        .eyebrow-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--hazel);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.7; }
        }

        .auth-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(28px, 4vw, 44px);
          font-weight: 500;
          color: var(--cream);
          line-height: 1.2;
          margin-bottom: 16px;
        }

        .auth-title em {
          font-style: italic;
          color: var(--hazel);
        }

        .auth-desc {
          font-size: 16px;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.6);
          line-height: 1.6;
          max-width: 400px;
        }

        .auth-actions {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .auth-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 16px 32px;
          background: var(--cream);
          border: none;
          border-radius: 16px;
          font-size: 16px;
          font-weight: 500;
          color: var(--ink);
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 8px 30px rgba(0,0,0,0.3);
          width: fit-content;
        }

        .auth-btn-primary:hover {
          background: var(--white);
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4);
        }

        .auth-secure {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .secure-icon {
          font-size: 14px;
        }

        .secure-text {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.5);
          letter-spacing: 0.05em;
        }

        .auth-badge {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 12px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          color: var(--cream);
          animation: floatBadge 4s ease-in-out infinite;
        }

        .badge-1 {
          bottom: 30px;
          right: 30%;
          animation-delay: 0s;
        }

        .badge-2 {
          top: 30px;
          right: 20%;
          animation-delay: 2s;
        }

        @keyframes floatBadge {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @media (max-width: 600px) {
          .auth-card {
            padding: 40px 24px;
            text-align: center;
          }
          .auth-actions {
            align-items: center;
          }
          .auth-btn-primary {
            width: 100%;
          }
          .auth-badge {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
