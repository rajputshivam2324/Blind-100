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
          background: var(--white);
          border-top: 1px solid rgba(221, 208, 188, 0.5);
          padding: 24px;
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
          font-size: 16px;
          font-weight: 400;
          color: var(--ink);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
          letter-spacing: -0.3px;
        }

        .logo-diamond {
          width: 8px;
          height: 8px;
          background: var(--hazel);
          transform: rotate(45deg);
          flex-shrink: 0;
        }

        .footer-logo em {
          font-style: italic;
          color: var(--hazel-dk);
        }
      `}</style>
    </footer>
  );
}
