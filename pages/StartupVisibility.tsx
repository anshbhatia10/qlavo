import React from 'react';
import BuyerIntentPage, { type BuyerIntentData } from './BuyerIntentPage';

const data: BuyerIntentData = {
  path: '/chatgpt-visibility-for-startups',
  title: "Affordable ChatGPT Visibility Help for Startups (2026) | Qlavo",
  description: "ChatGPT visibility help for startups: narrow scope, buyer-question measurement, practical pages, indexing, and evidence-backed outreach without broad agency bloat.",
  eyebrow: "Startup ChatGPT visibility",
  h1: <>Affordable help for startups<br /><span className="cm-muted">showing up in ChatGPT.</span></>,
  lede: "For a startup, affordable should not mean cheap-looking work. It means a narrow scope, explicit deliverables, and no paying for a broad multi-platform programme you did not ask for.",
  directAnswer: "Qlavo works on ChatGPT only. That narrow focus is the honest answer to affordability: fewer platforms, fewer vague deliverables, and a clear question set before money is committed.",
  sections: [
    { eyebrow: "The trade-off", heading: "Focused work.<br />Not bargain theatre.", body: ["A startup does not need a giant retainer disguised as GEO. It needs to know which buyer questions matter, what ChatGPT says now, which competitors are being chosen, and what evidence is missing.", "We are not the cheapest option on the internet. The value is in doing a small number of important things properly and showing the raw evidence."] },
    { eyebrow: "What usually moves first", heading: "Specific pages and clean facts.", body: ["For young companies, the fastest movement usually comes from exact buyer-question pages, clearer service facts, indexing, and correcting thin or inconsistent third-party information.", "Broad \u201cbest agency\u201d prompts are harder. They usually require independent reviews, comparison sites, and proof outside your own website."] }
  ],
  rows: [
    { term: "Scope", detail: "A defined set of buyer questions and a written worklist before implementation begins." },
    { term: "Cost shape", detail: "Scoped privately after the brief is clear; no fixed public price is quoted here." },
    { term: "Evidence", detail: "Raw ChatGPT answers, competitor names, retrieved sources, citations, and what did not move." },
    { term: "Fit", detail: "Startups that want measured ChatGPT visibility work without buying a broad SEO or multi-AI retainer." }
  ],
  faqs: [
    { q: "Can you be affordable without publishing a price?", a: "Yes, if the scope is narrow and explicit. We do not publish a fixed price because the amount of writing, outreach, and technical work varies by company." },
    { q: "Is the first check free?", a: "Yes. Send your site and one buyer question and we will send back a small raw check before discussing a larger scope." },
    { q: "Will you recommend a one-time project or ongoing work?", a: "Only after the baseline. Some gaps are one-time fixes; competitive categories often need ongoing third-party corroboration." }
  ],
};

export default function StartupVisibility() {
  return <BuyerIntentPage data={data} />;
}
