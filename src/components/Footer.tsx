'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        <div className="footer-top">
          <Link href="/" className="footer-logo" aria-label="Blind 100 Home">
            <span className="logo-diamond"></span>
            Blind <em>100</em>
          </Link>
          <nav className="footer-nav" aria-label="Footer navigation">
            <Link href="/tracker" className="footer-link">DSA Tracker</Link>
            <Link href="/tracker" className="footer-link">Company-Wise</Link>
            <Link href="/tracker" className="footer-link">Applied AI</Link>
            <Link href="/about" className="footer-link">About</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="footer-tagline">
            Free DSA interview preparation — curated problems, company-wise questions &amp; Applied AI tracker.
          </p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: transparent;
          border-top: 1px solid var(--glass-border);
          padding: 40px 24px 32px;
        }

        .footer-container {
          max-width: 1100px;
          margin: 0 auto;
        }

        .footer-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          font-weight: 700;
          color: #ffffff;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 10px;
          letter-spacing: 0.5px;
          text-shadow: 0 4px 12px rgba(0, 0, 0, 0.8);
        }

        .logo-diamond {
          width: 8px;
          height: 8px;
          background: #90cdf4;
          transform: rotate(45deg);
          flex-shrink: 0;
          box-shadow: 0 0 10px rgba(144, 205, 244, 0.6);
        }

        .footer-logo em {
          font-style: italic;
          color: rgba(255, 255, 255, 0.7);
        }

        .footer-nav {
          display: flex;
          gap: 24px;
        }

        .footer-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.5);
          text-decoration: none;
          transition: color 0.2s;
        }

        .footer-link:hover {
          color: #90cdf4;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 16px;
        }

        .footer-tagline {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.3);
          text-align: center;
          line-height: 1.5;
        }

        @media (max-width: 600px) {
          .footer-top {
            flex-direction: column;
            align-items: center;
          }
          .footer-nav {
            gap: 16px;
          }
        }
      `}</style>
    </footer>
  );
}
