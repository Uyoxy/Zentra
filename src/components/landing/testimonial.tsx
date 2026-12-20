"use client";

import { BookOpen, Compass, Lightbulb } from "lucide-react";

const learningHighlights = [
  {
    title: "Short lesson previews",
    description:
      "Explore concise introductions to digital skills, financial literacy, and blockchain topics.",
    icon: BookOpen,
  },
  {
    title: "Practice at your pace",
    description:
      "Move through the sample material at your own pace. Progress is not saved in this preview.",
    icon: Compass,
  },
  {
    title: "Understand the technology",
    description:
      "Learn foundational concepts behind Stellar and digital wallets without connecting a wallet.",
    icon: Lightbulb,
  },
];

const Testimonial = () => {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-20 text-center">
          <h2 className="mb-6 font-heading text-4xl font-bold text-text-primary md:text-5xl lg:text-6xl">
            Learn by exploring
          </h2>
          <p className="mx-auto max-w-xl font-body text-lg text-text-secondary md:text-xl">
            A transparent preview of the learning experience Zentra is building.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {learningHighlights.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-2xl bg-surface p-8 ring-1 ring-border sm:p-10"
            >
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-text-primary">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-text-primary">
                {title}
              </h3>
              <p className="mt-3 font-body text-base leading-relaxed text-text-secondary">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

