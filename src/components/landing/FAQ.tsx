"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What is Zentra?",
    answer:
      "Zentra is an educational platform preview with sample lessons covering practical skills, financial literacy, and blockchain fundamentals. Account, payment, rewards, and credential services are not connected. The wallet page offers an optional read-only Stellar Testnet balance lookup.",
  },
  {
    question: "How do I earn rewards?",
    answer: "Rewards are not currently available. The learning screens are previews and do not issue tokens or record on-chain activity.",
  },
  {
    question: "Are certificates recognized?",
    answer: "Credential issuance and verification are not implemented in this repository.",
  },
  {
    question: "Is it free to use?",
    answer: "You can explore the current sample learning pages without creating an account. No paid plans are offered through this preview.",
  },
  {
    question: "Do I need crypto knowledge?",
    answer: "No wallet is needed to explore the sample lessons. The optional wallet page reads public account data on Stellar Testnet only. Do not enter a PIN, password, or secret key into preview forms.",
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section className="w-full py-20 px-4 bg-surface flex flex-col items-center">
      {/* Title with tighter tracking and specific Slate color to match Figma */}
      <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12 text-center tracking-tight">
        Frequently Asked Questions
      </h2>

      <div className="w-full max-w-3xl flex flex-col space-y-3">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;

          return (
            <div
              key={index}
              className={`transition-all duration-300 border rounded-xl overflow-hidden ${
                isOpen 
                  ? "border-primary/60 bg-primary/10" // Gold border and soft yellow tint for active state
                  : "border-border bg-surface" // Subtle border for inactive
              }`}
            >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span className={`font-semibold text-lg ${isOpen ? "text-gray-900" : "text-gray-700"}`}>
                    {item.question}
                  </span>

                  <span
                    className={`transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-primary" : "text-gray-400"
                    }`}
                  >
                    <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
                  </span>
                </button>

              <div
                id={panelId}
                role="region"
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-6 text-gray-500 leading-relaxed text-base">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;