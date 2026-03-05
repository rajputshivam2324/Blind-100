'use client';

import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <>
      {/* Progress bar */}
      <div className="nav-progress-bar" id="progressBar"></div>

      <nav className="navbar">
        <div className="navbar-inner">
          {/* Logo */}
          <Link href="/" className="nav-logo">
            <span className="logo-diamond"></span>
            Blind <em>100</em>
          </Link>

          {/* Right CTA */}
          <div className="nav-right">
            {status === 'loading' ? (
              <span className="nav-loading">Loading...</span>
            ) : session ? (
              <>
                <Link href="/tracker" className="nav-tracker-btn">
                  Open Tracker <span className="arrow">→</span>
                </Link>
                <button onClick={() => signOut()} className="nav-signout">
                  Sign out
                </button>
              </>
            ) : (
              <button onClick={() => signIn('google')} className="nav-tracker-btn">
                Sign In <span className="arrow">→</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      <style jsx>{`
        .nav-progress-bar {
          position: fixed;
          top: 0;
          left: 0;
          height: 3px;
          width: 0%;
          background: linear-gradient(90deg, var(--hazel-lt), var(--hazel), var(--hazel-dk));
          z-index: 101;
          border-radius: 0 4px 4px 0;
          transition: width 0.4s ease-out;
          box-shadow: 0 0 10px rgba(200, 169, 126, 0.4);
        }

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 20px 32px;
          transition: transform 0.3s ease, padding 0.3s ease, background 0.3s ease;
        }

        .navbar-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
          padding: 0 40px;
          background: rgba(245, 239, 230, 0.65);
          backdrop-filter: blur(32px);
          -webkit-backdrop-filter: blur(32px);
          border: 1px solid rgba(221, 208, 188, 0.6);
          border-radius: 24px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.04), inset 0 2px 0 rgba(255, 255, 255, 0.5);
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .navbar-inner:hover {
          box-shadow: 0 12px 50px rgba(200, 169, 126, 0.08), inset 0 2px 0 rgba(255, 255, 255, 0.6);
          border-color: rgba(221, 208, 188, 0.8);
        }

        .nav-logo {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 500;
          color: var(--ink);
          text-decoration: none;
          letter-spacing: -0.02em;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .nav-logo:hover {
          transform: translateY(-2px) scale(1.02);
        }

        .logo-diamond {
          width: 14px;
          height: 14px;
          background: linear-gradient(135deg, var(--hazel-lt), var(--hazel), var(--hazel-dk));
          transform: rotate(45deg);
          flex-shrink: 0;
          border-radius: 3px;
          box-shadow: 0 4px 12px rgba(160, 120, 80, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.4);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .nav-logo:hover .logo-diamond {
          transform: rotate(225deg) scale(1.1);
          box-shadow: 0 6px 16px rgba(160, 120, 80, 0.6), inset 0 0 0 1px rgba(255, 255, 255, 0.5);
        }

        .nav-logo em {
          font-style: italic;
          font-weight: 500;
          color: transparent;
          background: linear-gradient(135deg, var(--hazel-dk), var(--ink-soft));
          -webkit-background-clip: text;
          background-clip: text;
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .nav-tracker-btn {
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 600;
          color: var(--cream);
          background: linear-gradient(135deg, var(--ink) 0%, #3a3632 100%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 12px 28px;
          border-radius: 999px;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
          letter-spacing: 0.02em;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 8px 25px rgba(28, 26, 24, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }

        .nav-tracker-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(28, 26, 24, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.15);
          background: linear-gradient(135deg, #3a3632 0%, var(--ink) 100%);
        }

        .nav-tracker-btn:active {
          transform: translateY(0);
          box-shadow: 0 4px 15px rgba(28, 26, 24, 0.2);
        }

        .nav-tracker-btn .arrow {
          font-size: 14px;
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .nav-tracker-btn:hover .arrow {
          transform: translateX(6px);
        }

        .nav-signout {
          font-family: 'Outfit', sans-serif;
          font-size: 15px;
          font-weight: 500;
          color: var(--ink-soft);
          background: transparent;
          border: 1px solid transparent;
          cursor: pointer;
          padding: 10px 20px;
          border-radius: 999px;
          transition: all 0.3s ease;
        }

        .nav-signout:hover {
          color: var(--hard);
          background: rgba(196, 122, 106, 0.08);
          border-color: rgba(196, 122, 106, 0.2);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(196, 122, 106, 0.1);
        }
        
        .nav-signout:active {
          transform: translateY(0);
        }

        .nav-loading {
          font-family: 'DM Mono', monospace;
          font-size: 14px;
          color: var(--ink-soft);
          letter-spacing: 0.05em;
          animation: pulse 1.5s infinite ease-in-out;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @media (max-width: 768px) {
          .navbar {
            padding: 16px 20px;
          }
          .navbar-inner {
            padding: 0 24px;
            height: 64px;
            border-radius: 20px;
          }
          .nav-logo {
            font-size: 22px;
          }
          .nav-tracker-btn {
            padding: 10px 20px;
            font-size: 14px;
          }
        }
      `}</style>

      <script dangerouslySetInnerHTML={{
        __html: `
          window.addEventListener("scroll", () => {
            const scrolled = window.scrollY / (Math.max(document.body.scrollHeight, document.body.offsetHeight) - window.innerHeight);
            const bar = document.getElementById("progressBar");
            if (bar) bar.style.width = Math.min((scrolled * 100), 100) + "%";
          });
        `
      }} />
    </>
  );
}
