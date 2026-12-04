"use client";

import { useState } from "react";

const faqs = [
  { q: "What are credits?", a: "One credit = one generation. Different tools cost different amounts (1–4 credits). You can see the cost on each tool's page before generating." },
  { q: "What happens when I run out?", a: "You can't generate until you top up or upgrade. Credits don't expire, and unused ones roll over month to month on paid plans." },
  { q: "Is the free tier actually useful?", a: "10 free credits on signup. That's roughly 3 blog posts, or 10 Instagram captions. Enough to know if it works for you before paying anything." },
  { q: "What languages are supported?", a: "You can prompt in any language. The AI responds in whatever language you write in, and the blog generator has an explicit language selector." },
];

export function FaqAccordion() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div key={faq.q} className="border border-white/07 rounded-2xl overflow-hidden">
          <button
            onClick={() => setOpenFaq(openFaq === i ? null : i)}
            className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-white/02 transition-colors"
          >
            <span className="font-semibold text-white text-sm">{faq.q}</span>
            <span className={`text-gray-400 transition-transform duration-200 ${openFaq === i ? "rotate-45" : ""}`}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
              </svg>
            </span>
          </button>
          {openFaq === i && (
            <div className="px-6 pb-5 text-sm text-gray-400 leading-relaxed border-t border-white/06 pt-4">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
