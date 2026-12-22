"use client";

import Link from "next/link";
import { getNetwork, isConnected, requestAccess } from "@stellar/freighter-api";
import { Horizon, Networks } from "@stellar/stellar-sdk";
import { useState } from "react";

const horizon = new Horizon.Server("https://horizon-testnet.stellar.org");

type BalanceState = "idle" | "loading" | "loaded" | "unfunded" | "error";

function getResponseStatus(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null || !("response" in error)) {
    return undefined;
  }

  const response = error.response;
  if (
    typeof response !== "object" ||
    response === null ||
    !("status" in response) ||
    typeof response.status !== "number"
  ) {
    return undefined;
  }

  return response.status;
}

function shortenPublicKey(publicKey: string): string {
  return `${publicKey.slice(0, 5)}...${publicKey.slice(-5)}`;
}

const WalletDashboard = () => {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [balanceState, setBalanceState] = useState<BalanceState>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);

  async function connectWallet() {
    setConnecting(true);
    setMessage(null);

    try {
      const connection = await isConnected();
      if (connection.error || !connection.isConnected) {
        setMessage(
          "Freighter was not detected. Install or enable the Freighter browser extension, then try again.",
        );
        return;
      }

      const access = await requestAccess();
      if (access.error || !access.address) {
        setMessage("Wallet access was not granted. Approve the request in Freighter to continue.");
        return;
      }

      const network = await getNetwork();
      if (network.error) {
        setMessage("Freighter's network could not be verified. Check the wallet and try again.");
        return;
      }

      if (network.networkPassphrase !== Networks.TESTNET) {
        setMessage("Wrong network. Switch Freighter to Stellar Testnet and reconnect.");
        return;
      }

      setPublicKey(access.address);
      setBalance(null);
      setBalanceState("loading");

      try {
        const account = await horizon.loadAccount(access.address);
        const nativeBalance = account.balances.find(
          (line) => line.asset_type === "native",
        );

        if (!nativeBalance) {
          setBalanceState("error");
          setMessage("The XLM balance was not included in Horizon's account response.");
          return;
        }

        setBalance(nativeBalance.balance);
        setBalanceState("loaded");
      } catch (error) {
        if (getResponseStatus(error) === 404) {
          setBalanceState("unfunded");
          return;
        }

        setBalanceState("error");
        setMessage("Could not read the XLM balance from Stellar Testnet. Check your connection and retry.");
      }
    } catch {
      setMessage("Freighter could not connect. Check the wallet extension and try again.");
    } finally {
      setConnecting(false);
    }
  }

  function disconnectWallet() {
    setPublicKey(null);
    setBalance(null);
    setBalanceState("idle");
    setMessage(null);
  }

  return (
    <main className="min-h-screen bg-[#F8F9FB] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="inline-flex rounded-full border border-[#E5EAF0] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#506078]">
          Wallet preview
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
          Stellar Testnet wallet
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#506078] sm:text-lg">
          Connect Freighter to read the public account address and XLM balance
          from Stellar Testnet. Zentra never requests or stores a secret key and
          does not sign or submit transactions.
        </p>

        <section className="mt-8 max-w-2xl rounded-xl border border-[#E5EAF0] bg-white p-5 shadow-sm sm:p-7" aria-label="Wallet account">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#506078]">
                Network
              </p>
              <p className="mt-1 font-semibold text-[#111827]">Stellar Testnet</p>
            </div>
            {publicKey ? (
              <button
                type="button"
                onClick={disconnectWallet}
                className="rounded-lg border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#334155] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5B00]"
              >
                Disconnect
              </button>
            ) : (
              <button
                type="button"
                onClick={connectWallet}
                disabled={connecting}
                className="rounded-lg bg-[#F4B42A] px-4 py-2 text-sm font-semibold text-[#111827] transition hover:bg-[#e6a81f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5B00] disabled:cursor-wait disabled:opacity-70"
              >
                {connecting ? "Connecting..." : "Connect Freighter"}
              </button>
            )}
          </div>

          {publicKey && (
            <div className="mt-6 border-t border-[#E5EAF0] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#506078]">
                Public key
              </p>
              <p className="mt-1 break-all font-mono text-sm text-[#111827]" title={publicKey}>
                <span className="sr-only">{publicKey}</span>
                <span aria-hidden="true">{shortenPublicKey(publicKey)}</span>
              </p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-[#506078]">
                XLM balance
              </p>
              <p className="mt-1 text-2xl font-semibold text-[#111827]" aria-live="polite">
                {balanceState === "loading" && "Loading..."}
                {balanceState === "loaded" && `${balance} XLM`}
                {balanceState === "idle" && "Not available yet"}
                {balanceState === "error" && "Not available"}
              </p>
              {balanceState === "unfunded" && (
                <p className="mt-2 text-sm leading-6 text-[#475569]" role="status">
                  This testnet account has not been funded. Add test XLM with{" "}
                  <a
                    href={`https://friendbot.stellar.org/?addr=${encodeURIComponent(publicKey)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#8A5B00] underline underline-offset-2"
                  >
                    Stellar Friendbot
                  </a>
                  , then reconnect to check the balance.
                </p>
              )}
            </div>
          )}

          {message && (
            <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-950" role="alert">
              {message}
            </p>
          )}
        </section>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <section className="rounded-xl border border-[#E5EAF0] bg-white p-5">
            <h2 className="text-base font-semibold text-[#111827]">Transactions and rewards</h2>
            <p className="mt-2 text-sm leading-6 text-[#506078]">
              Not available yet. Zentra does not submit transactions or distribute rewards.
            </p>
          </section>
          <section className="rounded-xl border border-[#E5EAF0] bg-white p-5">
            <h2 className="text-base font-semibold text-[#111827]">Credentials</h2>
            <p className="mt-2 text-sm leading-6 text-[#506078]">
              Not available yet. Credential issuance and verification are not implemented.
            </p>
          </section>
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
