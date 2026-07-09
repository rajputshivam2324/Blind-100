'use client';

export default function HowItWorks() {
  return (
    <section className="transition-quote-section" id="quote">
      <div className="transition-bg"></div>
      
      <div className="quote-container">
        <div className="quote-content">
          <div className="quote-icon">✧</div>
          
          <blockquote className="quote-block">
            <p className="quote-sanskrit">
              कर्मण्येवाधिकारस्ते मा फलेषु कदाचन |<br/>
              मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि || ४७ ||
            </p>
            
            <p className="quote-english">
              &ldquo;You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty.&rdquo;
            </p>
            
            <footer className="quote-author">
              — Bhagavad Gita
            </footer>
          </blockquote>
        </div>
      </div>

      <style jsx>{`
        .transition-quote-section {
          padding: 80px 24px 200px; /* Shifted padding to move content upwards */
          position: relative;
          margin-top: -120px; /* Overlaps with the bottom of Hero */
          margin-bottom: -120px; /* Overlaps with the top of bottom-journey */
          z-index: 10;
        }

        .quote-block {
          margin: 0;
          padding: 0;
          border: none;
        }

        .transition-bg {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: url('/images/transition.png') center/cover no-repeat;
          z-index: -1;
          /* Smoothly feather the top and bottom edges so it blends flawlessly */
          mask-image: linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
          -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
        }

        .quote-container {
          max-width: 900px;
          margin: 0 auto;
        }

        .quote-content {
          padding: 40px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .quote-icon {
          font-size: 32px;
          color: #90cdf4;
          margin-bottom: 32px;
          opacity: 0.8;
          text-shadow: 0 4px 12px rgba(0,0,0,0.6);
        }

        .quote-sanskrit {
          font-family: 'Playfair Display', serif;
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 24px;
          line-height: 1.3;
          text-shadow: 0 8px 24px rgba(0,0,0,0.8);
        }

        .quote-english {
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-size: clamp(20px, 2.5vw, 26px);
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.6;
          max-width: 700px;
          margin: 0 auto 32px;
          text-shadow: 0 4px 16px rgba(0,0,0,0.6);
        }

        .quote-author {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #90cdf4;
          text-shadow: 0 4px 8px rgba(0,0,0,0.5);
        }
      `}</style>
    </section>
  );
}
