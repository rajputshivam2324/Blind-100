'use client';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: "🔐",
      title: "Sign in with Google",
      desc: "One click. No forms, no passwords. Your Google account is your identity — we only ask for your name and email."
    },
    {
      num: "02",
      icon: "🎯",
      title: "Pick a topic, start solving",
      desc: "Browse the Blind 100 list organized by topic. Click Solve, go to LeetCode, come back and check it off."
    },
    {
      num: "03",
      icon: "✨",
      title: "Get surprised by Vardaan",
      desc: "Stuck? Hit the Vardaan link on any problem — a hand-picked resource that'll unlock your thinking in minutes."
    }
  ];

  return (
    <section className="how" id="how">
      <div className="how-container">
        <div className="how-header">
          <span className="how-label">
            <span className="label-icon">⚡</span>
            How it works
          </span>
        </div>

        <div className="how-grid">
          {steps.map((step, i) => (
            <div key={i} className="how-card" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="card-connector">
                <div className="connector-line"></div>
                {i < steps.length - 1 && <div className="connector-arrow">→</div>}
              </div>

              <div className="step-number">
                <span>{step.num}</span>
              </div>

              <div className="step-icon">
                {step.icon}
              </div>

              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>

              <div className="step-glow"></div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .how {
          padding: 80px 24px 120px;
          position: relative;
          background: linear-gradient(180deg, transparent 0%, rgba(200,169,126,0.05) 50%, transparent 100%);
        }

        .how-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .how-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .how-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--hazel-dk);
          background: rgba(200, 169, 126, 0.15);
          padding: 10px 20px;
          border-radius: 30px;
        }

        .label-icon {
          font-size: 14px;
        }

        .how-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          position: relative;
        }

        .how-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 40px 32px;
          text-align: center;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .how-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 25px 80px rgba(160, 120, 80, 0.2);
          border-color: var(--hazel);
        }

        .card-connector {
          position: absolute;
          top: 50%;
          right: -30px;
          transform: translateY(-50%);
          z-index: 1;
        }

        .connector-line {
          width: 60px;
          height: 2px;
          background: linear-gradient(90deg, var(--hazel-lt), var(--hazel));
        }

        .connector-arrow {
          position: absolute;
          right: -8px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--hazel);
          font-size: 16px;
          animation: arrowPulse 1.5s ease-in-out infinite;
        }

        @keyframes arrowPulse {
          0%, 100% { transform: translateY(-50%) translateX(0); }
          50% { transform: translateY(-50%) translateX(5px); }
        }

        .step-number {
          position: absolute;
          top: 20px;
          right: 20px;
          font-family: 'Playfair Display', serif;
          font-size: 48px;
          font-weight: 500;
          color: var(--hazel-lt);
          line-height: 1;
          opacity: 0.5;
        }

        .step-icon {
          width: 72px;
          height: 72px;
          margin: 0 auto 24px;
          background: linear-gradient(135deg, var(--hazel-xs) 0%, var(--hazel-lt) 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          transition: transform 0.3s;
        }

        .how-card:hover .step-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .step-title {
          font-size: 18px;
          font-weight: 600;
          color: var(--ink);
          margin-bottom: 12px;
        }

        .step-desc {
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
          color: var(--ink-soft);
        }

        .step-glow {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(200,169,126,0.1) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.4s;
          pointer-events: none;
        }

        .how-card:hover .step-glow {
          opacity: 1;
        }

        @media (max-width: 900px) {
          .how-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .card-connector {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
