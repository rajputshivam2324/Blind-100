'use client';

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import AuthCta from '@/components/AuthCta';
import Footer from '@/components/Footer';

export default function LandingPage() {
  useEffect(() => {
    // Scroll-triggered animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <div className="section-divider">
          <span className="divider-line"></span>
          <span className="divider-text">What you get</span>
          <span className="divider-line"></span>
        </div>

        <Features />

        <div className="section-divider">
          <span className="divider-line"></span>
          <span className="divider-text">How it works</span>
          <span className="divider-line"></span>
        </div>

        <HowItWorks />
        <AuthCta />
      </main>
      <Footer />

      <style jsx>{`
        .section-divider {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 0 48px;
          margin: 0;
        }

        .divider-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
        }

        .divider-text {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--ink-mute);
          white-space: nowrap;
          padding: 0 10px;
        }

        @media (max-width: 768px) {
          .section-divider {
            padding: 0 24px;
          }
        }
      `}</style>
    </>
  );
}
