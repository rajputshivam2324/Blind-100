import type { Metadata } from 'next';
import AboutPageContent from './AboutPageContent';

const SITE_URL = 'https://blind100.shivamio.in';

export const metadata: Metadata = {
  title: 'About Blind 100 — Free DSA Tracker, Company-Wise Questions, Striver A2Z & Applied AI',
  description:
    'Blind 100 is a free DSA interview tracker with 100 curated LeetCode problems, 3,200+ company-wise questions across 635 companies (Google, Amazon, Meta, Microsoft), and 217 Applied AI interview questions. Covers Striver A2Z, Blind 75, NeetCode 150 & Grind 75.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Blind 100 — DSA Tracker, Company-Wise Questions & Applied AI',
    description:
      '100 curated DSA problems, 3,200+ company-wise LeetCode questions across 635 companies, and 217 Applied AI interview questions — all free with progress sync.',
    url: `${SITE_URL}/about`,
  },
};

// JSON-LD for the about/FAQ page
const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/about#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is Blind 100?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Blind 100 is a free, curated collection of 100 essential LeetCode DSA problems for coding interview preparation, 3,200+ company-wise LeetCode questions tagged by frequency across 635 companies, and 217 Applied AI & AI Engineering interview questions. It covers topics from Arrays to Dynamic Programming, company-specific problems for Google, Amazon, Meta, Microsoft, and more — all with free progress tracking and cross-device sync.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is Blind 100 different from Striver A2Z sheet or Blind 75?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Blind 100 combines the best problems from Striver A2Z sheet, Blind 75, NeetCode 150, and Grind 75 into a single tracker. What sets it apart is the company-wise question bank with 3,200+ problems tagged by frequency and recency across 635 companies, 217 Applied AI questions, editorial solutions, difficulty filters, and free cross-device progress sync.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between Blind 100 and Blind 75?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Blind 75 is the original curated list of 75 LeetCode problems for interview prep. Blind 100 expands on it with 100 carefully selected DSA problems, a massive company-wise question bank covering 635 companies with frequency data, 217 Applied AI questions, editorial solutions, difficulty filters, and free cross-device progress tracking via Google Sign-in.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Blind 100 include company-wise LeetCode problems?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes — this is one of the biggest features. Blind 100 includes 3,200+ company-wise LeetCode problems across 635 companies including Google (2,192 problems), Amazon (1,862), Microsoft (1,301), Meta (1,300), Bloomberg (1,112), Apple, Uber, TikTok, Oracle, Goldman Sachs, Adobe, and many more. Each problem is tagged with frequency and recency data.',
          },
        },
        {
          '@type': 'Question',
          name: 'What Applied AI and AI Engineering topics are covered?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The Applied AI section covers 217 questions across 7 categories: Core LLM & Transformer Architecture (35), Advanced RAG & Retrieval (40), Agentic Workflows & Multi-Agent Systems (35), Evaluations & LLMOps (35), Live Coding Challenges (30), AI System Design (30), and Take-Home Assignments (12).',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Blind 100 free to use?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, Blind 100 is completely free. You can browse all 100 DSA problems, 3,200+ company-wise questions, and 217 Applied AI questions without signing in. Sign in with Google to save your progress and sync it across devices.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/about#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'About',
          item: `${SITE_URL}/about`,
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutPageContent />
    </>
  );
}
