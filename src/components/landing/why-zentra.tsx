import Image from "next/image";
import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
});

type Reason = {
  title: string;
  description: string;
  icon: string;
};

const reasons: Reason[] = [
  {
    title: "Learning previews",
    description:
      "Explore lesson previews on practical topics. Rewards are not issued in this frontend preview.",
    icon: "/assets/why-zentra/earn.svg",
  },
  {
    title: "Credentials, explained",
    description:
      "Learn how verifiable credentials work. Zentra does not currently issue on-chain credentials.",
    icon: "/assets/why-zentra/protection.svg",
  },
  {
    title: "Self-paced exploration",
    description:
      "Start with self-paced sample lessons designed for a broad range of learners.",
    icon: "/assets/why-zentra/community.svg",
  },
  {
    title: "Wallet concepts",
    description:
      "Learn about wallet safety. The wallet page optionally reads public account data on Stellar Testnet and never requests a secret key.",
    icon: "/assets/why-zentra/digital-wallet.svg",
  },
  {
    title: "Payments, explained",
    description:
      "Read about payment concepts. Wallet connections and payouts are not available yet.",
    icon: "/assets/why-zentra/payouts.svg",
  },
  {
    title: "Open preview",
    description:
      "Browse the current learning preview without an account.",
    icon: "/assets/why-zentra/global.svg",
  },
];

const WhyZentra = () => {
  return (
    <section className="bg-secondary-background px-4 py-20 sm:px-6 lg:px-8 lg:py-35.5">
      <div className="mx-auto max-w-260">
        <div className="mx-auto max-w-170 text-center">
          <h2
            className={`${syne.className} text-[25px] font-bold tracking-normal text-text-primary sm:text-5xl lg:text-[54px] leading-[1.12]`}
          >
            The Future of Learning
          </h2>
          <p className="mx-auto mt-5 max-w-160 text-base leading-tight text-text-secondary sm:text-lg sm:leading-[1.35]">
            Explore a growing set of learning previews built around practical
            skills. Accounts, rewards, and credentials are not connected; the
            optional wallet view is read-only and testnet-only.
          </p>
        </div>

        <div className="mt-22 divide-y divide-border lg:mt-22 lg:grid lg:grid-cols-3 lg:divide-y-0">
          {reasons.map((reason, index) => (
            <article
              key={reason.title}
              className={`flex flex-col py-8 last:pb-0 sm:px-6 lg:min-h-65 lg:px-7 lg:py-7 ${
                index % 3 === 1 ? "lg:border-x lg:border-secondary-border" : ""
              }`}
            >
              <div className="flex h-9 w-12 items-start lg:h-11">
                <Image
                  src={reason.icon}
                  alt=""
                  width={40}
                  height={40}
                  aria-hidden="true"
                  className="h-9 w-9 object-contain"
                />
              </div>

              <h3 className="mt-11 min-h-6 text-xl leading-[1.2] font-bold text-text-primary lg:mt-[66px] lg:min-h-8 lg:text-[26px]">
                {reason.title}
              </h3>
              <p className="mt-5 max-w-82.5 font-normal text-base leading-tight text-text-muted sm:text-base lg:mt-7 lg:text-[18px] lg:leading-tight">
                {reason.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyZentra;

