'use client';

export default function Features() {
  const features = [
    {
      icon: "📋",
      title: "Topic-wise grouping",
      desc: "Problems organized by category — Arrays, Trees, DP, Graphs and more. Work one topic at a time.",
      color: "var(--easy)"
    },
    {
      icon: "✦",
      title: "Vardaan Articles",
      desc: "Every problem ships with curated learning resources. VisuAlgo, NeetCode, and more.",
      color: "var(--hazel)"
    },
    {
      icon: "⭕",
      title: "Live Progress Ring",
      desc: "A satisfying ring fills as you solve. Easy, Medium, Hard breakdown always visible.",
      color: "var(--med)"
    },
    {
      icon: "🔍",
      title: "Instant Search",
      desc: "Filter by problem name or topic as you type. No page reloads, just instant results.",
      color: "var(--hard)"
    },
    {
      icon: "🔐",
      title: "Google Sign-in",
      desc: "No passwords to remember. One click with Google and your progress syncs everywhere.",
      color: "var(--hazel-dk)"
    },
    {
      icon: "🎯",
      title: "Difficulty Filters",
      desc: "View All, Todo, or Solved at any time. Warm up with Easy, grind Medium, respect Hard.",
      color: "var(--easy)"
    }
  ];

  return (
    <section className="features" id="features">
      <div className="features-container">
        <div className="features-header">
          <span className="features-label">
            <span className="label-icon">✦</span>
            Features
          </span>
          <h2 className="features-title">
            Everything you need.<br />
            <em>Nothing you don't.</em>
          </h2>
        </div>

        <div className="features-grid">
          {features.map((feature, i) => (
            <div
              key={i}
              className="feature-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="feature-icon" style={{ background: `${feature.color}15`, color: feature.color }}>
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
              <div className="feature-hover-icon">{feature.icon}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .features {
          padding: 100px 24px;
          position: relative;
        }

        .features-container {
          max-width: 1100px;
          margin: 0 auto;
        }

        .features-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .features-label {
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
          margin-bottom: 20px;
        }

        .label-icon {
          font-size: 14px;
        }

        .features-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 500;
          line-height: 1.15;
          letter-spacing: -1px;
          color: var(--ink);
        }

        .features-title em {
          font-style: italic;
          color: var(--hazel-dk);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .feature-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 32px 28px;
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--hazel), var(--hazel-dk));
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 60px rgba(160, 120, 80, 0.15);
          border-color: var(--hazel);
        }

        .feature-card:hover::before {
          transform: scaleX(1);
        }

        .feature-icon {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          margin-bottom: 20px;
          transition: transform 0.3s;
        }

        .feature-card:hover .feature-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .feature-title {
          font-size: 18px;
          font-weight: 600;
          color: var(--ink);
          margin-bottom: 10px;
        }

        .feature-desc {
          font-size: 14px;
          font-weight: 400;
          line-height: 1.7;
          color: var(--ink-soft);
        }

        .feature-hover-icon {
          position: absolute;
          bottom: -20px;
          right: -20px;
          font-size: 100px;
          opacity: 0;
          transform: rotate(-20deg) scale(0.8);
          transition: all 0.4s;
          pointer-events: none;
        }

        .feature-card:hover .feature-hover-icon {
          opacity: 0.08;
          transform: rotate(-15deg) scale(1);
        }

        @media (max-width: 900px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
