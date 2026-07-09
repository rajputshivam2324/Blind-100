'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session, status } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY / (Math.max(document.body.scrollHeight, document.body.offsetHeight) - window.innerHeight);
      const bar = document.getElementById("progressBar");
      if (bar) bar.style.width = Math.min((scrolled * 100), 100) + "%";
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="nav-progress-bar" id="progressBar"></div>

      <nav className="navbar" aria-label="Main navigation">
        <div className="navbar-inner">
          {/* Logo */}
          <Link href="/" className="nav-logo">
            Blind<span className="logo-accent">100</span>
          </Link>

          {/* Right CTA */}
          <div className="nav-right">
            {/* Always show Tracker link */}
            <Link href="/tracker" className="btn-nav">
              Tracker
            </Link>

            {status === 'loading' ? (
              <span className="nav-loading">...</span>
            ) : session ? (
              <button onClick={() => signOut()} className="btn-nav-ghost">
                Sign out
              </button>
            ) : (
              <button onClick={() => signIn('google')} className="btn-nav-ghost">
                Sign in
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
          background: linear-gradient(90deg, var(--accent-blue), var(--accent-green));
          z-index: 1001;
          transition: width 0.2s ease-out;
        }

        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 24px;
          display: flex;
          justify-content: center;
          pointer-events: none;
        }

        .navbar-inner {
          pointer-events: auto;
          width: 100%;
          max-width: 1200px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          
          /* Glassmorphism */
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--glass-border);
          border-radius: 999px;
          box-shadow: var(--nm-glass-out);
          transition: box-shadow 0.3s;
        }

        .navbar-inner:hover {
          box-shadow: var(--nm-glass-out-hover);
        }

        .nav-logo {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          font-weight: 700;
          color: var(--ink);
          text-decoration: none;
        }

        .logo-accent {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 800;
          color: var(--accent-blue);
          margin-left: 2px;
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .btn-nav {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
          background: rgba(255, 255, 255, 0.5);
          border: 1px solid var(--glass-border-light);
          padding: 10px 24px;
          border-radius: 999px;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.2s;
          box-shadow: var(--nm-glass-out-sm);
        }

        .btn-nav:hover {
          background: #ffffff;
          color: var(--bg-color);
          transform: translateY(-2px);
          box-shadow: var(--nm-glass-out);
        }

        .btn-nav-ghost {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: var(--ink-soft);
          background: transparent;
          border: none;
          padding: 10px 16px;
          cursor: pointer;
          transition: color 0.2s;
        }

        .btn-nav-ghost:hover {
          color: var(--ink);
        }

        .nav-loading {
          font-size: 14px;
          color: var(--ink-soft);
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }

        @media (max-width: 768px) {
          .navbar {
            padding: 16px;
          }
          .navbar-inner {
            padding: 0 20px;
            height: 56px;
          }
        }
      `}</style>
    </>
  );
}
