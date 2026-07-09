import type { Metadata } from "next";
import { Outfit, Playfair_Display, DM_Mono, DM_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { auth } from "../auth";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-dm-mono",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const SITE_URL = "https://blind100.shivamio.in";
const SITE_NAME = "Blind 100";
const SITE_DESCRIPTION =
  "Master DSA interviews with 217+ curated LeetCode problems, Striver A2Z sheet tracker, company-wise questions (Google, Amazon, Meta, Microsoft), and 200+ Applied AI & AI Engineering questions. Free progress tracking, editorial solutions & difficulty filters.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "Blind 100 — DSA Interview Tracker | Striver A2Z Sheet, LeetCode, Applied AI & Company-Wise Questions",
    template: "%s | Blind 100 — DSA Interview Tracker",
  },

  description: SITE_DESCRIPTION,

  keywords: [
    "blind 100",
    "blind 75",
    "dsa tracker",
    "dsa interview questions",
    "leetcode",
    "leetcode tracker",
    "striver",
    "striver a2z sheet",
    "neetcode",
    "neetcode 150",
    "grind 75",
    "coding interview preparation",
    "company wise dsa questions",
    "applied ai interview",
    "ai engineering interview",
    "data structures and algorithms",
    "dsa sheet 2026",
    "takeuforward",
    "sde sheet",
  ],

  authors: [{ name: "Shivam", url: SITE_URL }],
  creator: "Shivam",
  publisher: SITE_NAME,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title:
      "Blind 100 — DSA Interview Tracker | Striver A2Z Sheet, LeetCode & Applied AI",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Blind 100 — Master DSA Interviews with 217+ Curated Problems, Striver A2Z Sheet & Applied AI Tracker",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Blind 100 — DSA Interview Tracker | Striver A2Z, LeetCode & Applied AI",
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/og-image.png`],
  },

  category: "Education",
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/tracker?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og-image.png`,
      },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#webapp`,
      name: "Blind 100 DSA Tracker",
      url: `${SITE_URL}/tracker`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "Free DSA interview tracker with 217+ LeetCode problems organized by topic, Striver A2Z sheet coverage, company-wise questions from Google, Amazon, Meta, Microsoft, and 200+ Applied AI & AI Engineering questions with progress tracking.",
      featureList: [
        "217+ curated LeetCode DSA problems",
        "Striver A2Z sheet problem coverage",
        "Company-wise interview questions (Google, Amazon, Meta, Microsoft, Apple)",
        "200+ Applied AI & AI Engineering interview questions",
        "Progress tracking with Google Sign-in",
        "Difficulty filters (Easy, Medium, Hard)",
        "Topic-wise organization (Arrays, Trees, Graphs, DP, etc.)",
        "Editorial solutions and explanations",
        "Cross-device progress sync",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Blind 100?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Blind 100 is a free, curated collection of 217+ essential LeetCode and DSA problems for coding interview preparation. It covers topics like Arrays, Trees, Graphs, Dynamic Programming, and more — organized similar to the Striver A2Z sheet and Blind 75 list.",
          },
        },
        {
          "@type": "Question",
          name: "How is this different from Striver A2Z sheet or Blind 75?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Blind 100 combines the best problems from Striver A2Z sheet, Blind 75, NeetCode 150, and Grind 75 into a single tracker with company-wise tagging. It also includes 200+ Applied AI & AI Engineering interview questions — something no other sheet offers.",
          },
        },
        {
          "@type": "Question",
          name: "Does Blind 100 include company-wise LeetCode problems?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Blind 100 features company-wise problem filters for Google, Amazon, Meta, Microsoft, Apple, and 50+ more companies. Each problem is tagged with frequency and recency data to help you focus on the most asked questions.",
          },
        },
        {
          "@type": "Question",
          name: "What Applied AI and AI Engineering topics are covered?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The Applied AI section covers 200+ questions on RAG systems, LLM fine-tuning, multi-agent orchestration, vector databases, prompt engineering, MLOps, LLMOps, evaluation frameworks, embeddings, transformer architecture, and AI system design.",
          },
        },
        {
          "@type": "Question",
          name: "Is Blind 100 free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Blind 100 is completely free. You can browse all problems without signing in. Sign in with Google to save your progress and sync it across devices.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "DSA Tracker",
          item: `${SITE_URL}/tracker`,
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#topic-list`,
      name: "DSA Topics Covered",
      description:
        "Complete list of data structures and algorithms topics covered in the Blind 100 tracker",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Arrays & Hashing" },
        { "@type": "ListItem", position: 2, name: "Two Pointers" },
        { "@type": "ListItem", position: 3, name: "Sliding Window" },
        { "@type": "ListItem", position: 4, name: "Stack" },
        { "@type": "ListItem", position: 5, name: "Binary Search" },
        { "@type": "ListItem", position: 6, name: "Linked List" },
        { "@type": "ListItem", position: 7, name: "Trees" },
        { "@type": "ListItem", position: 8, name: "Tries" },
        { "@type": "ListItem", position: 9, name: "Heap / Priority Queue" },
        { "@type": "ListItem", position: 10, name: "Backtracking" },
        { "@type": "ListItem", position: 11, name: "Graphs" },
        { "@type": "ListItem", position: 12, name: "Dynamic Programming" },
        { "@type": "ListItem", position: 13, name: "Greedy" },
        { "@type": "ListItem", position: 14, name: "Intervals" },
        { "@type": "ListItem", position: 15, name: "Math & Geometry" },
        { "@type": "ListItem", position: 16, name: "Bit Manipulation" },
      ],
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable} ${dmMono.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Providers session={session}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
