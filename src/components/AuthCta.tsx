'use client';

import { signIn } from 'next-auth/react';

export default function AuthCta() {
  return (
    <section className="auth-section">
      <div className="auth-container">
        <div className="auth-content">
          <h2 className="auth-title">
            Ready to start your journey?
          </h2>
          <p className="auth-desc">
            Join thousands of developers tracking their progress with purpose. No noise. Just a clear path forward.
          </p>
        </div>

        <div className="auth-actions">
          <button onClick={() => signIn('google')} className="btn-primary-auth">
            <span className="btn-text">Sign in with Google</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .auth-section {
          padding: 80px 24px 160px;
          position: relative;
        }

        .auth-container {
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .auth-content {
          margin-bottom: 48px;
        }

        .auth-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(36px, 5vw, 64px);
          font-weight: 700;
          color: #ffffff;
          line-height: 1.1;
          margin-bottom: 24px;
          text-shadow: 0 8px 24px rgba(0,0,0,0.8);
        }

        .auth-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 20px;
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
          text-shadow: 0 4px 12px rgba(0,0,0,0.6);
        }

        .auth-actions {
          display: flex;
          justify-content: center;
        }

        .btn-primary-auth {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 20px 48px;
          background: #2B6CB0;
          border: none;
          border-radius: 999px;
          color: #ffffff;
          font-family: 'DM Sans', sans-serif;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 10px 30px rgba(43, 108, 176, 0.3);
        }

        .btn-primary-auth:hover {
          background: #1A365D;
          transform: translateY(-4px);
          box-shadow: 0 15px 40px rgba(26, 54, 93, 0.4);
        }
      `}</style>
    </section>
  );
}
