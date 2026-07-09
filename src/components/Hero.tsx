'use client';

import Link from 'next/link';
import { useSession, signIn } from 'next-auth/react';

export default function Hero() {
  const { data: session } = useSession();

  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <div className="badge-nature">
          DSA &amp; AI — Curated for 2026
        </div>

        <h1 className="hero-title">
          Master the interview.<br />
          <em>Enjoy the journey.</em>
        </h1>

        <p className="hero-sub">
          The definitive collection of 217+ essential DSA problems, company-wise questions &amp; Applied AI interview prep.<br />
          Beautifully organized so you can focus entirely on learning.
        </p>

        <div className="hero-actions">
          <Link href="/tracker" className="btn-primary">
            {session ? 'Open Your Tracker' : 'Browse the Tracker'}
          </Link>
          {!session && (
            <button onClick={() => signIn('google')} className="btn-secondary">
              Sign in with Google
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 120px 24px 60px;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }

        .hero-bg {
          position: absolute;
          top: -10%; left: -10%; right: -10%; bottom: -10%;
          background: url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=100&w=3000&auto=format&fit=crop') center/cover no-repeat;
          z-index: -2;
          animation: slowPan 40s ease-in-out infinite alternate;
        }

        .hero-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(to bottom, rgba(5, 10, 21, 0.2), rgba(5, 10, 21, 0.6));
          z-index: -1;
        }

        @keyframes slowPan {
          from { transform: scale(1) translate(0, 0); }
          to { transform: scale(1.08) translate(-1%, -1%); }
        }

        .hero-content {
          width: 100%;
          max-width: 900px;
          text-align: center;
          animation: floatIn 1s cubic-bezier(0.2, 0.8, 0.2, 1);
          z-index: 1;
        }

        @keyframes floatIn {
          from { opacity: 0; transform: translateY(30px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .badge-nature {
          display: inline-block;
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #ffffff;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          padding: 8px 16px;
          border-radius: 999px;
          margin-bottom: 32px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(48px, 8vw, 84px);
          font-weight: 700;
          line-height: 1.1;
          color: #ffffff;
          margin-bottom: 24px;
          text-shadow: 0 4px 24px rgba(0, 0, 0, 0.6);
        }

        .hero-title em {
          font-style: italic;
          color: #90cdf4;
          display: block;
        }

        .hero-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(18px, 2.5vw, 24px);
          font-weight: 400;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.6;
          max-width: 800px;
          margin: 0 auto 48px;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
        }

        .hero-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 18px 36px;
          background: #ffffff;
          border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #050a15;
          cursor: pointer;
          border: none;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        }

        .btn-primary:hover {
          background: #f0f4f8;
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(255, 255, 255, 0.2);
        }

        .btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 18px 36px;
          background: transparent;
          border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.3);
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.6);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(255, 255, 255, 0.1);
        }

        @media (max-width: 768px) {
          .hero-actions {
            flex-direction: column;
          }
          .hero-actions > * {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
