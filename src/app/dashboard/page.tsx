import Link from "next/link";
import { BookOpen, ShieldCheck, Wallet } from "lucide-react";

export const metadata = {
  title: "Dashboard",
  description: "Zentra learner dashboard preview",
};

const unavailableFeatures = [
  {
    title: "Learning progress",
    description:
      "Course enrollment and saved learner progress are not connected yet.",
    icon: BookOpen,
  },
  {
    title: "Wallet activity",
    description:
      "No wallet is connected, and no balances or transactions are available.",
    icon: Wallet,
  },
  {
    title: "Credentials",
    description:
      "Zentra does not currently issue or verify learning credentials.",
    icon: ShieldCheck,
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#F8F9FB] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="inline-flex rounded-full border border-[#F4B42A]/40 bg-[#FFF8E8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#8A5B00]">
          Preview
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
          Your learning space
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#506078] sm:text-lg">
          A personalized dashboard will show your learning activity when
          accounts and saved progress are available. This preview does not use
          sample balances or learner records.
        </p>

        <section
          aria-label="Dashboard feature availability"
          className="mt-8 grid gap-4 md:grid-cols-3"
        >
          {unavailableFeatures.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF8E8] text-[#8A5B00]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-[#111827]">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#506078]">
                {description}
              </p>
            </article>
          ))}
        </section>

        <Link
          href="/catalog"
          className="mt-8 inline-flex rounded-full bg-[#F4B42A] px-5 py-3 text-sm font-semibold text-[#111827] transition hover:bg-[#e6a81f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5B00]"
        >
          Explore sample lessons
        </Link>
      </div>
    </main>
  );
}
