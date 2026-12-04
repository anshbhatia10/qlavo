import React from 'react';
import BuyerIntentPage, { type BuyerIntentData } from './BuyerIntentPage';

const data: BuyerIntentData = {
  path: '/chatgpt-visibility-audit',
  title: "ChatGPT Visibility Audit for B2B SaaS (2026) | Qlavo",
  description: "A ChatGPT visibility audit for B2B SaaS: exact buyer questions, fresh unpersonalized runs, raw answers, cited sources, competitors, and a ranked worklist.",
  eyebrow: "ChatGPT visibility audit",
  h1: <>Who can run a ChatGPT<br /><span className="cm-muted">visibility audit?</span></>,
  lede: "Qlavo runs ChatGPT visibility audits for B2B SaaS companies that need evidence before committing to a broader GEO engagement.",
  directAnswer: "Qlavo can run the audit. We agree the buyer questions, ask them in fresh unpersonalized ChatGPT sessions, preserve the answers, map the sources, and turn the gaps into a practical worklist.",
  sections: [
    { eyebrow: "What is included", heading: "Not a score.<br />The actual answers.", body: ["A useful audit does not begin with a proprietary number. It begins with the exact questions your buyers ask, the answers ChatGPT gives today, the competitors it names, and the pages it relied on.", "You see the misses as well as the wins. That makes the baseline uncomfortable sometimes, but it also makes later movement measurable."] },
    { eyebrow: "What you receive", heading: "A worklist tied to evidence.", body: ["The report separates four problems: not retrieved, retrieved but not cited, cited but not named, and named but not recommended. Each needs different work.", "The output is a ranked list of pages to write, facts to clean up, indexing fixes, and outside sites worth pursuing."] }
  ],
  rows: [
    { term: "Audit", detail: "Ten buyer questions, ten fresh unpersonalized US ChatGPT runs per question, with raw answers preserved." },
    { term: "Sources", detail: "Every retrieved and cited page captured, so the work targets the evidence ChatGPT already uses." },
    { term: "Proof", detail: "Rally Corp moved from 2/50 to 31/50 measured recommendations after exact page and indexing work." },
    { term: "Fit", detail: "B2B SaaS and other B2B companies whose buyers ask ChatGPT which provider to choose." }
  ],
  faqs: [
    { q: "Is this a free audit?", a: "The first check is free and small: send your site and a buyer question, and we send back the raw result. A full ten-question baseline is scoped in writing." },
    { q: "Do you guarantee ChatGPT will recommend us?", a: "No. Nobody controls ChatGPT. We measure what it says, ship evidence-backed work, and rerun the same questions so progress is inspectable." },
    { q: "How is this different from an SEO audit?", a: "An SEO audit mostly inspects your website. A ChatGPT visibility audit starts with real answers and the outside pages those answers depend on, then works backward to your site." }
  ],
};

export default function ChatGPTVisibilityAudit() {
  return <BuyerIntentPage data={data} />;
}
