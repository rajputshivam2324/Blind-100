'use client';

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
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
        <HowItWorks />

        <div className="bottom-journey">
          <div className="bottom-bg"></div>
          <div className="bottom-overlay"></div>
          <AuthCta />
          <Footer />
        </div>
      </main>

      <style jsx>{`
        main {
          background-color: #050a15;
        }

        .bottom-journey {
          position: relative;
          overflow: hidden;
          z-index: 1;
        }

        .bottom-bg {
          position: absolute;
          top: -10%; left: -10%; right: -10%; bottom: -10%;
          background: url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=100&w=3000&auto=format&fit=crop') center/cover no-repeat;
          z-index: -2;
          animation: slowPanBot 50s ease-in-out infinite alternate;
        }

        .bottom-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(to bottom, rgba(5, 10, 21, 0.3), rgba(5, 10, 21, 0.7));
          z-index: -1;
        }

        @keyframes slowPanBot {
          from { transform: scale(1) translate(0, 0); }
          to { transform: scale(1.08) translate(-1%, 1%); }
        }
      `}</style>
    </>
  );
}
