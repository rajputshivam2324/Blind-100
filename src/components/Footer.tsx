'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <Link href="/" className="footer-logo">
          <span className="logo-diamond"></span>
          Blind <em>100</em>
        </Link>
      </div>

      <style jsx>{`
        .footer {
          background: transparent;
          border-top: 1px solid var(--glass-border);
          padding: 32px 24px;
        }

        .footer-container {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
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
      `}</style>
    </footer>
  );
}
