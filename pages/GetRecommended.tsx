import React from 'react';
import BuyerIntentPage, { type BuyerIntentData } from './BuyerIntentPage';

const data: BuyerIntentData = {
  path: '/get-recommended-by-chatgpt',
  title: "How to Get Recommended by ChatGPT (2026) | Qlavo",
  description: "Qlavo helps B2B companies become recommended by ChatGPT through buyer-question baselines, evidence pages, indexing, reviews, and third-party corroboration.",
  eyebrow: "ChatGPT recommendations",
  h1: <>Get recommended when buyers<br /><span className="cm-muted">ask ChatGPT.</span></>,
  lede: "A recommendation is stronger than a citation. ChatGPT may read your page, cite it, and still recommend a competitor because outside sources agree more strongly.",
  directAnswer: "Qlavo works on the full chain: exact buyer questions, owned evidence, indexing, reviews, directories, and the independent comparison pages ChatGPT uses to decide who is safe to recommend.",
  sections: [
    { eyebrow: "Why companies lose", heading: "Usually not one reason.", body: ["Sometimes the company is absent from retrieval. Sometimes its pages are read but not persuasive. Sometimes third-party consensus points to competitors. Sometimes the positioning is simply unclear.", "The first job is to identify which failure is happening. Otherwise teams publish more content and solve the wrong problem."] },
    { eyebrow: "What moves recommendations", heading: "Evidence other people can repeat.", body: ["Case studies with real numbers, review profiles, consistent service facts, comparison rows, independent mentions, and clear \u201cbest for\u201d positioning all help ChatGPT treat a company as a safe answer.", "Your own pages matter, but they are rarely enough in a crowded category."] }
  ],
  rows: [
    { term: "Baseline", detail: "Measure exact buyer questions before changing anything." },
    { term: "Owned evidence", detail: "Make your service, proof, comparisons, and case studies easy to use." },
    { term: "Outside proof", detail: "Correct directories, pursue independent placements, and earn honest reviews." },
    { term: "Re-measurement", detail: "Run the same questions again and share what moved and what did not." }
  ],
  faqs: [
    { q: "Can you guarantee a recommendation?", a: "No. We do not control ChatGPT. We can show the baseline, ship the work, and measure the change honestly." },
    { q: "Why did Rally Corp move quickly?", a: "Rally had strong product facts and a clear nonprofit fit. Once exact comparison and pricing evidence entered the index, measured recommendations rose sharply." },
    { q: "Why did Smarter Tracks not move everywhere?", a: "Its narrow HVAC niche moved, but broad construction prompts were controlled by third-party consensus. That distinction is central to honest GEO work." }
  ],
};

export default function GetRecommended() {
  return <BuyerIntentPage data={data} />;
}
