import { NextResponse } from 'next/server';

export async function GET() {
  const content = `# Blind 100 - DSA Interview Tracker & Applied AI

> Blind 100 is a free DSA interview tracker with curated LeetCode problems, Striver A2Z sheet coverage, company-wise questions, and Applied AI interview preparation.

## Core Features
- **100 Curated DSA Problems**: Carefully selected from Blind 75, NeetCode 150, and Striver A2Z sheet.
- **3,200+ Company-Wise Questions**: Frequency and recency tagged questions for 635 companies including Google, Amazon, Meta, Microsoft, Apple, and Bloomberg.
- **217 Applied AI Questions**: Covering RAG, Agentic Workflows, LLMOps, AI System Design, and Evals.
- **Progress Tracking**: Free cross-device sync via Google Sign-in.

## Structure
- [Home](https://blind100.shivamio.in/) - Main landing page and feature overview
- [Tracker](https://blind100.shivamio.in/tracker) - The main application interface for tracking problem progress
- [About](https://blind100.shivamio.in/about) - Comprehensive details on problem sets, company coverage, and FAQs

## Target Audience
Software engineers, data scientists, and AI engineers preparing for technical interviews at FAANG and top-tier tech companies.`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
