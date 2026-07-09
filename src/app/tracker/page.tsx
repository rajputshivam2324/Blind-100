import type { Metadata } from 'next';
import TrackerPageClient from './TrackerPageClient';

export const metadata: Metadata = {
  title: 'DSA Tracker — Blind 100 | Striver A2Z Sheet, LeetCode Problems & Applied AI Questions',
  description:
    'Track your DSA interview preparation progress. 217+ curated LeetCode problems organized by topic — Arrays, Trees, Graphs, DP & more. Includes Striver A2Z sheet coverage, company-wise questions from Google, Amazon, Meta, Microsoft, and 200+ Applied AI & AI Engineering interview questions.',
  alternates: {
    canonical: 'https://blind100.shivamio.in/tracker',
  },
  openGraph: {
    title: 'DSA Tracker — Blind 100 | Striver A2Z Sheet, LeetCode & Applied AI',
    description:
      'Track your progress on 217+ curated LeetCode DSA problems, company-wise interview questions, and 200+ Applied AI questions. Free with cross-device sync.',
    url: 'https://blind100.shivamio.in/tracker',
  },
};

export default function TrackerPage() {
  return <TrackerPageClient />;
}
