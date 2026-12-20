"use client";

import type { StaticImageData } from "next/image";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  chevronRightIcon,
} from "../../../public/assets";

const learningPathIcons: Record<"chevronRight", StaticImageData> = {
  chevronRight: chevronRightIcon,
};

type PathIconName = keyof typeof learningPathIcons;

const pathIconSizes: Record<PathIconName, { width: number; height: number }> = {
  chevronRight: { width: 20, height: 20 },
};

const PathIcon = ({
  name,
  className,
}: {
  name: PathIconName;
  className?: string;
}) => {
  const size = pathIconSizes[name];

  return (
    <Image
      src={learningPathIcons[name]}
      alt=""
      width={size.width}
      height={size.height}
      className={className}
      aria-hidden="true"
    />
  );
};

type LearningTier = {
  tier: string;
  title: string;
  description: string;
  topics: string[];
};

const tiers: LearningTier[] = [
  {
    tier: "Foundations",
    title: "Stellar basics",
    description:
      "An introduction to wallets, public networks, and digital payments.",
    topics: ["Wallet concepts", "Network basics"],
  },
  {
    tier: "Smart contracts",
    title: "Soroban concepts",
    description:
      "Explore what smart contracts are and how Soroban relates to Stellar.",
    topics: ["Contract fundamentals", "Soroban overview"],
  },
  {
    tier: "Digital finance",
    title: "Safer digital payments",
    description:
      "Learn common digital payment terms and basic wallet safety practices.",
    topics: ["Payment basics", "Key safety"],
  },
];

const TierBadge = ({ label }: { label: string }) => (
  <span className="inline-flex rounded-full border border-primary/70 bg-primary/10 px-3 py-1 text-xs font-semibold text-text-secondary">
    {label}
  </span>
);

const LearningPaths = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollNext = () => {
    scrollRef.current?.scrollBy({ left: 340, behavior: "smooth" });
  };

  return (
    <section className="bg-surface px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-[1180px]">
        <header className="max-w-2xl">
          <TierBadge label="Example learning path" />
          <h2 className="font-heading mt-5 text-[28px] leading-[1.12] font-bold text-text-primary sm:text-[42px] lg:text-[48px]">
            Explore Stellar fundamentals
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Sample topics introduce Stellar wallets, transactions, and smart
            contract concepts. This learning path is illustrative; it does not
            enroll learners, save progress, or issue rewards.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/catalog"
              className="inline-flex items-center justify-center rounded-full bg-[#F4B42A] px-5 py-3 text-sm font-bold text-[#1A1A1A] transition hover:bg-[#e6a81f]"
            >
              Browse the catalog
            </Link>
          </div>
        </header>

        <div className="relative mt-12 lg:mt-14">
          <div
            ref={scrollRef}
            className="flex snap-x snap-mandatory gap-0 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {tiers.map((tier, index) => (
              <article
                key={tier.tier}
                className={`flex min-w-[min(100%,300px)] shrink-0 snap-start flex-col px-5 py-2 sm:min-w-[320px] sm:px-6 lg:min-w-0 lg:flex-1 lg:px-8 ${
                  index > 0
                    ? "border-border max-lg:mt-8 max-lg:border-t max-lg:pt-8 lg:mt-0 lg:border-l lg:border-t-0 lg:pt-2"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <TierBadge label={tier.tier} />
                  <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-text-muted">
                    Sample
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-text-primary sm:text-2xl">
                  {tier.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
                  {tier.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {tier.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full bg-secondary-background px-3 py-1.5 text-xs font-medium text-text-secondary"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <Link
                    href="/catalog"
                    className="inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-3 text-sm font-bold text-text-primary transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:py-3.5"
                  >
                    View sample lessons
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="View next learning tier"
            className="absolute top-1/2 right-0 z-10 hidden h-11 w-11 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-border bg-surface text-text-primary shadow-[0_4px_14px_rgba(15,23,42,0.08)] transition hover:bg-secondary-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:flex"
          >
            <PathIcon name="chevronRight" className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default LearningPaths;

