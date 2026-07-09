'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const DSA_TOPICS = [
  { name: 'Array & Hashing', count: 9, icon: '⬡' },
  { name: 'Two Pointers', count: 5, icon: '⇄' },
  { name: 'Sliding Window', count: 6, icon: '⊞' },
  { name: 'Stack', count: 7, icon: '▤' },
  { name: 'Binary Search', count: 6, icon: '⊘' },
  { name: 'Linked List', count: 8, icon: '⟶' },
  { name: 'Trees', count: 15, icon: '⌥' },
  { name: 'Tries', count: 2, icon: '⌬' },
  { name: 'Heap / Priority Queue', count: 7, icon: '△' },
  { name: 'Backtracking', count: 5, icon: '↺' },
  { name: 'Graphs', count: 4, icon: '⬢' },
  { name: 'Dynamic Programming', count: 15, icon: '⧉' },
  { name: 'Intervals', count: 4, icon: '⊟' },
  { name: 'Math & Geometry', count: 6, icon: '∑' },
];

const AI_TOPICS = [
  { name: 'Core LLM & Transformer Architecture', count: 35 },
  { name: 'Advanced RAG & Retrieval', count: 40 },
  { name: 'Agentic Workflows & Multi-Agent Systems', count: 35 },
  { name: 'Evaluations & LLMOps', count: 35 },
  { name: 'Live Coding Challenges', count: 30 },
  { name: 'AI System Design & Architecture', count: 30 },
  { name: 'Take-Home Assignments', count: 12 },
];

const TOP_COMPANIES = [
  { name: 'Google', count: 2192 },
  { name: 'Amazon', count: 1862 },
  { name: 'Microsoft', count: 1301 },
  { name: 'Meta', count: 1300 },
  { name: 'Bloomberg', count: 1112 },
  { name: 'Uber', count: 341 },
  { name: 'TikTok', count: 339 },
  { name: 'Oracle', count: 293 },
  { name: 'Apple', count: 277 },
  { name: 'Goldman Sachs', count: 245 },
  { name: 'TCS', count: 191 },
  { name: 'Salesforce', count: 171 },
  { name: 'LinkedIn', count: 169 },
  { name: 'Adobe', count: 146 },
  { name: 'Walmart Labs', count: 129 },
];

const FAQ_DATA = [
  {
    q: 'What is Blind 100?',
    a: 'Blind 100 is a free, curated collection of 100 essential LeetCode DSA problems for coding interview preparation, 3,200+ company-wise LeetCode questions tagged by frequency across 635 companies, and 217 Applied AI & AI Engineering interview questions. It covers topics from Arrays to Dynamic Programming, company-specific problems for Google, Amazon, Meta, Microsoft, and more — all with progress tracking and cross-device sync.',
  },
  {
    q: 'How is Blind 100 different from Striver A2Z sheet or Blind 75?',
    a: 'Blind 100 combines the best problems from Striver A2Z sheet, Blind 75, NeetCode 150, and Grind 75 into a single tracker. What sets it apart is the company-wise question bank with 3,200+ problems tagged by frequency and recency across 635 companies, 217 Applied AI questions, editorial solutions, difficulty filters, and free cross-device progress sync.',
  },
  {
    q: 'What is the difference between Blind 100 and Blind 75?',
    a: 'Blind 75 is the original curated list of 75 LeetCode problems for interview prep. Blind 100 expands on it with 100 carefully selected DSA problems, a massive company-wise question bank covering 635 companies with frequency data, 217 Applied AI questions, editorial solutions, difficulty filters, and free cross-device progress tracking via Google Sign-in.',
  },
  {
    q: 'Does Blind 100 include company-wise LeetCode problems?',
    a: 'Yes — this is one of the biggest features. Blind 100 includes 3,200+ company-wise LeetCode problems across 635 companies including Google (2,192 problems), Amazon (1,862), Microsoft (1,301), Meta (1,300), Bloomberg (1,112), Apple, Uber, TikTok, Oracle, Goldman Sachs, Adobe, and many more. Each problem is tagged with frequency and recency data so you can focus on what your target company actually asks.',
  },
  {
    q: 'What Applied AI and AI Engineering topics are covered?',
    a: 'The Applied AI section covers 217 questions across 7 categories: Core LLM & Transformer Architecture (35), Advanced RAG & Retrieval (40), Agentic Workflows & Multi-Agent Systems (35), Evaluations & LLMOps (35), Live Coding Challenges (30), AI System Design (30), and Take-Home Assignments (12).',
  },
  {
    q: 'Is Blind 100 free to use?',
    a: 'Yes, Blind 100 is completely free. You can browse all 100 DSA problems, 3,200+ company-wise questions, and 217 Applied AI questions without signing in. Sign in with Google to save your progress and sync it across devices.',
  },
];

export default function AboutPageContent() {
  return (
    <>
      <Navbar />
      <main className="about-main">
        <div className="about-bg"><div className="about-bg-img" /></div>
        <div className="about-overlay" />

        <div className="about-container">
          {/* Hero intro — GEO-optimized self-contained answer paragraph */}
          <section className="about-hero">
            <div className="section-label">About</div>
            <h1 className="about-h1">
              What is <em>Blind 100?</em>
            </h1>
            <p className="about-lede">
              Blind 100 is a free DSA interview tracker with 100 curated LeetCode problems
              drawn from Striver&apos;s A2Z sheet, Blind 75, NeetCode 150, and Grind 75 —
              a company-wise question bank with 3,200+ problems tagged by frequency across
              635 companies including Google, Amazon, Meta, and Microsoft —
              and 217 Applied AI &amp; AI Engineering interview questions.
              Track your progress across devices with Google Sign-in.
            </p>
          </section>

          {/* Company-Wise Section */}
          <section className="topics-section">
            <h2 className="section-heading">3,200+ Company-Wise Questions · 635 Companies</h2>
            <p className="section-sub">
              Every problem tagged with frequency and recency data — know exactly what your target company asks.
            </p>
            <div className="company-grid">
              {TOP_COMPANIES.map((c) => (
                <div key={c.name} className="company-card">
                  <span className="company-name">{c.name}</span>
                  <span className="company-count">{c.count.toLocaleString()}</span>
                </div>
              ))}
              <div className="company-card company-more">
                <span className="company-name">+ 620 more companies</span>
              </div>
            </div>
          </section>

          {/* DSA Topics */}
          <section className="topics-section">
            <h2 className="section-heading">100 DSA Problems · 14 Topics</h2>
            <p className="section-sub">
              Every problem is hand-picked for maximum interview coverage — 10 Easy, 64 Medium, 26 Hard.
            </p>
            <div className="topics-grid">
              {DSA_TOPICS.map((t) => (
                <div key={t.name} className="topic-card">
                  <span className="topic-icon">{t.icon}</span>
                  <span className="topic-name">{t.name}</span>
                  <span className="topic-count">{t.count}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Applied AI Topics */}
          <section className="topics-section">
            <h2 className="section-heading">217 Applied AI Questions · 7 Categories</h2>
            <p className="section-sub">
              The most comprehensive Applied AI &amp; AI Engineering interview bank — covering
              RAG, multi-agent systems, LLMOps, evals, system design, and live coding.
            </p>
            <div className="ai-topics-list">
              {AI_TOPICS.map((t) => (
                <div key={t.name} className="ai-topic-row">
                  <span className="ai-topic-name">{t.name}</span>
                  <span className="ai-topic-bar">
                    <span className="ai-topic-fill" style={{ width: `${(t.count / 40) * 100}%` }} />
                  </span>
                  <span className="ai-topic-count">{t.count}</span>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ Section */}
          <section className="faq-section">
            <h2 className="section-heading">Frequently Asked Questions</h2>
            <div className="faq-list">
              {FAQ_DATA.map((faq, i) => (
                <details key={i} className="faq-item">
                  <summary className="faq-question">
                    <span>{faq.q}</span>
                    <span className="faq-chevron">+</span>
                  </summary>
                  <p className="faq-answer">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="about-cta">
            <h2 className="cta-heading">Start tracking your progress</h2>
            <Link href="/tracker" className="cta-btn">
              Open the Tracker
            </Link>
          </section>
        </div>

        <Footer />
      </main>

      <style jsx>{`
        .about-main {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          background: #050a15;
        }

        .about-bg {
          position: fixed;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }

        .about-bg-img {
          position: absolute;
          top: -10%; left: -10%; right: -10%; bottom: -10%;
          background: url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2400&auto=format&fit=crop') center/cover no-repeat;
          animation: panAbout 50s ease-in-out infinite alternate;
        }

        .about-overlay {
          position: fixed;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            rgba(5, 10, 21, 0.55) 0%,
            rgba(5, 10, 21, 0.75) 40%,
            rgba(5, 10, 21, 0.88) 100%
          );
          pointer-events: none;
        }

        @keyframes panAbout {
          from { transform: scale(1) translate(0, 0); }
          to { transform: scale(1.06) translate(-0.5%, 0.5%); }
        }

        .about-container {
          position: relative;
          z-index: 2;
          max-width: 800px;
          margin: 0 auto;
          padding: 140px 24px 40px;
        }

        /* ---- Hero ---- */
        .about-hero {
          margin-bottom: 80px;
        }

        .section-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #90cdf4;
          margin-bottom: 20px;
        }

        .about-h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(40px, 7vw, 68px);
          font-weight: 700;
          line-height: 1.08;
          color: #ffffff;
          margin-bottom: 28px;
          text-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
        }

        .about-h1 em {
          font-style: italic;
          color: #90cdf4;
        }

        .about-lede {
          font-family: 'DM Sans', sans-serif;
          font-size: 19px;
          font-weight: 400;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.88);
          max-width: 680px;
        }

        /* ---- Sections ---- */
        .topics-section {
          margin-bottom: 72px;
        }

        .section-heading {
          font-family: 'Playfair Display', serif;
          font-size: clamp(24px, 4vw, 32px);
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 8px;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.4);
        }

        .section-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          color: rgba(255, 255, 255, 0.6);
          line-height: 1.5;
          margin-bottom: 28px;
        }

        /* ---- Company Grid ---- */
        .company-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
          gap: 8px;
        }

        .company-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 12px;
          transition: background 0.2s, border-color 0.2s;
        }

        .company-card:hover {
          background: rgba(144, 205, 244, 0.06);
          border-color: rgba(144, 205, 244, 0.18);
        }

        .company-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.85);
        }

        .company-count {
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          font-weight: 300;
          color: #90cdf4;
        }

        .company-more {
          border-style: dashed;
          border-color: rgba(255, 255, 255, 0.12);
        }

        .company-more .company-name {
          color: rgba(255, 255, 255, 0.45);
          font-size: 13px;
        }

        /* ---- DSA Topic Grid ---- */
        .topics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 10px;
        }

        .topic-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 12px;
          transition: background 0.2s, border-color 0.2s;
        }

        .topic-card:hover {
          background: rgba(144, 205, 244, 0.06);
          border-color: rgba(144, 205, 244, 0.18);
        }

        .topic-icon {
          font-size: 16px;
          color: #90cdf4;
          flex-shrink: 0;
          width: 22px;
          text-align: center;
        }

        .topic-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.85);
          flex: 1;
        }

        .topic-count {
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.4);
        }

        /* ---- AI Topics ---- */
        .ai-topics-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ai-topic-row {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .ai-topic-name {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.8);
          min-width: 260px;
          flex-shrink: 0;
        }

        .ai-topic-bar {
          flex: 1;
          height: 6px;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 3px;
          overflow: hidden;
        }

        .ai-topic-fill {
          display: block;
          height: 100%;
          background: linear-gradient(90deg, #90cdf4, #63b3ed);
          border-radius: 3px;
          transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .ai-topic-count {
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.4);
          min-width: 28px;
          text-align: right;
        }

        /* ---- FAQ ---- */
        .faq-section {
          margin-bottom: 80px;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 24px;
        }

        .faq-item {
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 14px;
          overflow: hidden;
          transition: border-color 0.2s;
        }

        .faq-item[open] {
          border-color: rgba(144, 205, 244, 0.2);
        }

        .faq-question {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 18px 20px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          list-style: none;
          user-select: none;
          transition: color 0.2s;
        }

        .faq-question::-webkit-details-marker { display: none; }
        .faq-question::marker { content: ''; }

        .faq-question:hover {
          color: #90cdf4;
        }

        .faq-chevron {
          font-size: 20px;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.3);
          flex-shrink: 0;
          transition: transform 0.2s;
        }

        .faq-item[open] .faq-chevron {
          transform: rotate(45deg);
        }

        .faq-answer {
          padding: 0 20px 20px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.65);
        }

        /* ---- CTA ---- */
        .about-cta {
          text-align: center;
          padding: 60px 0 80px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .cta-heading {
          font-family: 'Playfair Display', serif;
          font-size: clamp(28px, 5vw, 42px);
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 28px;
          text-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
        }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          padding: 18px 40px;
          background: #ffffff;
          border-radius: 999px;
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: #050a15;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        }

        .cta-btn:hover {
          background: #f0f4f8;
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(255, 255, 255, 0.15);
        }

        /* ---- Responsive ---- */
        @media (max-width: 640px) {
          .about-container { padding-top: 110px; }
          .company-grid { grid-template-columns: repeat(2, 1fr); }
          .topics-grid { grid-template-columns: 1fr; }
          .ai-topic-row { flex-wrap: wrap; }
          .ai-topic-name { min-width: 100%; }
          .ai-topic-bar { min-width: 0; }
        }
      `}</style>
    </>
  );
}
