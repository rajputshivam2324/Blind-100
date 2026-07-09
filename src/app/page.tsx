import type { Metadata } from 'next';
import LandingPage from '@/components/LandingPage';

export const metadata: Metadata = {
  title: 'Blind 100 — DSA Interview Tracker | Striver A2Z Sheet, LeetCode, Applied AI & Company-Wise Questions',
  description:
    'Master coding interviews with Blind 100 — 217+ curated LeetCode DSA problems, Striver A2Z sheet tracker, company-wise questions for Google, Amazon, Meta, Microsoft, and 200+ Applied AI & AI Engineering questions. Free progress tracking with cross-device sync.',
  alternates: {
    canonical: 'https://blind100.shivamio.in',
  },
  openGraph: {
    title: 'Blind 100 — DSA Interview Tracker | Striver A2Z Sheet, LeetCode & Applied AI',
    description:
      'The definitive collection of 217+ essential LeetCode problems, Striver A2Z coverage, company-wise interview questions & Applied AI tracker. Free, beautifully organized, with progress sync.',
    url: 'https://blind100.shivamio.in',
  },
};

export default function Home() {
  return <LandingPage />;
}
