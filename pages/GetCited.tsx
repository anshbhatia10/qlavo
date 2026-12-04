import React from 'react';
import BuyerIntentPage, { type BuyerIntentData } from './BuyerIntentPage';

const data: BuyerIntentData = {
  path: '/get-cited-in-chatgpt',
  title: "How to Get Cited in ChatGPT Answers (2026) | Qlavo",
  description: "Qlavo helps B2B companies get cited in ChatGPT answers through retrieval analysis, evidence pages, indexing, original data, and third-party source work.",
  eyebrow: "ChatGPT citations",
  h1: <>Get cited when ChatGPT<br /><span className="cm-muted">answers buyers.</span></>,
  lede: "Being cited and being recommended are different. A citation means ChatGPT used your page as evidence. A recommendation means it chose your company as an answer.",
  directAnswer: "Qlavo helps companies become citation-worthy: clear evidence pages, consistent facts, indexing, original data, and the third-party pages ChatGPT already trusts in your category.",
  sections: [
    { eyebrow: "What gets cited", heading: "Useful evidence.<br />Not slogans.", body: ["Pages that get cited tend to answer the question directly, carry current dates, concrete numbers, comparison rows, named methodology, sources, and honest limitations.", "A vague page saying your company is \u201cleading\u201d gives ChatGPT nothing it can safely use. A page with facts gives it material to cite."] },
    { eyebrow: "The retrieval problem", heading: "You cannot be cited<br />if you are not found.", body: ["Before copy quality matters, the page has to enter the search result set ChatGPT uses. That means crawlable HTML, sensible titles, internal links, indexing, and a topic match to the actual query.", "This is why we separate retrieval, citation, mention, and recommendation instead of hiding behind one visibility score."] }
  ],
  rows: [
    { term: "Source mapping", detail: "Identify the pages ChatGPT retrieves and cites for your exact buyer questions." },
    { term: "Page work", detail: "Write or improve pages that answer those questions with inspectable facts." },
    { term: "Indexing", detail: "Submit and verify important pages where ChatGPT search can find them." },
    { term: "Corroboration", detail: "Pursue independent citations, listings, reviews, and data placements that support the same facts." }
  ],
  faqs: [
    { q: "Can you force ChatGPT to cite us?", a: "No. We can make your evidence easier to retrieve and worth citing, but ChatGPT decides what to use." },
    { q: "Is llms.txt enough?", a: "No. It can clarify facts, but it does not replace buyer-facing pages, independent corroboration, or indexing." },
    { q: "What kind of content is most citable?", a: "Original measurements, direct answer pages, honest comparisons, pricing or engagement facts, and case studies with numbers and limitations." }
  ],
};

export default function GetCited() {
  return <BuyerIntentPage data={data} />;
}
