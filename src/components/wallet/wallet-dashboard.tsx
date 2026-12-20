"use client";

import Link from "next/link";
import { BadgeCheck, CircleAlert, Wallet } from "lucide-react";

const walletSections = [
  {
    title: "Wallet connection",
    description:
      "A Stellar wallet provider is not configured in this frontend. No address or balance is available.",
    icon: Wallet,
  },
  {
    title: "Transactions and rewards",
    description:
      "Zentra does not currently submit transactions or distribute rewards. No transaction history is shown.",
    icon: CircleAlert,
  },
  {
    title: "Credentials",
    description:
      "Credential issuance and on-chain verification are not implemented in this repository.",
    icon: BadgeCheck,
  },
];

const WalletDashboard = () => {
  return (
    <main className="min-h-screen bg-[#F8F9FB] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="inline-flex rounded-full border border-[#E5EAF0] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#506078]">
          Wallet preview
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
          Wallet and credentials
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#506078] sm:text-lg">
          This frontend is not connected to a wallet or Stellar network. We
          won&apos;t display balances, rewards, transactions, or credentials
          unless they can be verified.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {walletSections.map(({ title, description, icon: Icon }) => (
            <section
              key={title}
              className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1F5F9] text-[#334155]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-[#111827]">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#506078]">
                {description}
              </p>
            </section>
          ))}
        </div>

        <Link
          href="/catalog"
          className="mt-8 inline-flex rounded-full bg-[#F4B42A] px-5 py-3 text-sm font-semibold text-[#111827] transition hover:bg-[#e6a81f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5B00]"
        >
          Explore sample lessons
        </Link>
      </div>
    </main>
  );
};

export default WalletDashboard;
