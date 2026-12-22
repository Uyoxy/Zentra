"use client";

import { useState } from "react";
import { Syne } from "next/font/google";
import { Check } from "lucide-react";
import Image from "next/image";
import TextInput from "@/components/form/TextInput";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const syne = Syne({ subsets: ["latin"], weight: ["700", "800"] });

// ── Step 1 data ──────────────────────────────────────────────────────────────
const PIN_LENGTH = 6;

// ── Step 2 data ──────────────────────────────────────────────────────────────
const INTERESTS = [
  "DeFi", "Blockchain Basics", "Stellar", "Smart Contracts",
  "NFTs", "Web3 Dev", "Financial Literacy", "Crypto Trading",
  "Identity & Privacy", "DAOs",
];
const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
type Level = (typeof LEVELS)[number];

// ── Helpers ──────────────────────────────────────────────────────────────────
function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

// ── Progress bar ─────────────────────────────────────────────────────────────
function ProgressBar({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Step ${step} of 3`}>
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className={[
            "h-1.5 flex-1 rounded-full transition-all duration-300",
            n <= step ? "bg-[#F5B841]" : "bg-[#E2E8F0]",
          ].join(" ")}
        />
      ))}
    </div>
  );
}

// ── Step 1 — Email + PIN ─────────────────────────────────────────────────────
function StepCredentials({
  email, setEmail, pin, setPin, onNext,
}: {
  email: string; setEmail: (v: string) => void;
  pin: string; setPin: (v: string) => void;
  onNext: () => void;
}) {
  const [touched, setTouched] = useState({ email: false, pin: false });

  const emailError = touched.email && !isValidEmail(email);
  const pinError = touched.pin && pin.length !== PIN_LENGTH;
  const canContinue = isValidEmail(email) && pin.length === PIN_LENGTH;

  function handlePinChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value.replace(/\D/g, "").slice(0, PIN_LENGTH);
    setPin(v);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className={`${syne.className} text-[28px] font-bold text-[#0F172A]`}>
          Create your account
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          This account-creation flow is a preview; it does not create an account.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <TextInput
          type="email"
          label="Email address"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          state={emailError ? "error" : email && isValidEmail(email) ? "success" : "default"}
          errorMessage="Please enter a valid email address"
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />

        <div className="flex flex-col gap-1">
          <label className="flex items-center gap-1.5 text-[12px] font-medium text-[#475569]">
            PIN (6 digits)
          </label>
          {/* PIN dot display */}
          <div className="flex gap-3 py-2" aria-hidden="true">
            {Array.from({ length: PIN_LENGTH }).map((_, i) => (
              <div
                key={i}
                className={[
                  "h-3 w-3 rounded-full border-2 transition-all",
                  i < pin.length
                    ? "border-[#F5B841] bg-[#F5B841]"
                    : "border-[#E2E8F0] bg-white",
                ].join(" ")}
              />
            ))}
          </div>
          <input
            type="password"
            inputMode="numeric"
            value={pin}
            onChange={handlePinChange}
            onBlur={() => setTouched((t) => ({ ...t, pin: true }))}
            maxLength={PIN_LENGTH}
            placeholder="••••••"
            aria-label="6-digit PIN"
            className={[
              "w-full rounded-lg border bg-white px-3 py-2.5 text-[16px] tracking-[0.5em] placeholder-[#94A3B8] transition-colors focus:outline-none focus:border-indigo-500",
              pinError ? "border-[#DC2626] text-[#DC2626]" : "border-[#E2E8F0] text-[#0F172A]",
            ].join(" ")}
          />
          {pinError && (
            <p role="alert" className="text-[12px] text-[#DC2626]">
              PIN must be 6 digits
            </p>
          )}
        </div>
      </div>

      <Button
        variant="primary"
        disabled={!canContinue}
        onClick={onNext}
        className="w-full"
      >
        Continue
      </Button>

      <p className="text-center text-sm text-[#475569]">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-[#14B8A6] hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

// ── Step 2 — Interests + Skill Level ────────────────────────────────────────
function StepInterests({
  selected, setSelected, level, setLevel, onNext, onBack,
}: {
  selected: string[]; setSelected: (v: string[]) => void;
  level: Level | null; setLevel: (v: Level) => void;
  onNext: () => void; onBack: () => void;
}) {
  function toggle(item: string) {
    setSelected(
      selected.includes(item)
        ? selected.filter((s) => s !== item)
        : [...selected, item]
    );
  }

  const canContinue = selected.length > 0 && level !== null;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className={`${syne.className} text-[28px] font-bold text-[#0F172A]`}>
          What do you want to learn?
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Pick your interests and skill level — we&apos;ll personalise your path.
        </p>
      </div>

      {/* Interest chips */}
      <div>
        <p className="mb-2 text-[12px] font-medium text-[#475569]">
          Select topics ({selected.length} selected)
        </p>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((item) => {
            const active = selected.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggle(item)}
                aria-pressed={active}
                className={[
                  "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "border-[#F5B841] bg-[#F5B841] text-[#0F172A]"
                    : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#F5B841]",
                ].join(" ")}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Skill level */}
      <div>
        <p className="mb-2 text-[12px] font-medium text-[#475569]">
          Your current level
        </p>
        <div className="grid grid-cols-3 gap-2">
          {LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLevel(l)}
              aria-pressed={level === l}
              className={[
                "rounded-xl border py-3 text-sm font-medium transition-colors",
                level === l
                  ? "border-[#14B8A6] bg-[#14B8A6]/10 text-[#0F172A]"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#14B8A6]",
              ].join(" ")}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button
          variant="primary"
          disabled={!canContinue}
          onClick={onNext}
          className="flex-1"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}

// ── Step 3 — Preview completion ─────────────────────────────────────────────
function StepWelcome({ email }: { email: string }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5B841]/20 text-[#8A5B00]">
        <Check className="h-8 w-8" aria-hidden="true" />
      </div>

      <div>
        <h1 className={`${syne.className} text-[28px] font-bold text-[#0F172A]`}>
          Preview complete
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Thanks for exploring Zentra, <span className="font-medium text-[#0F172A]">{email}</span>
        </p>
      </div>

      <div className="w-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-[#D97706]">
          Preview only
        </p>
        <p className="mt-2 text-lg font-semibold text-[#0F172A]">
          No account or reward was created
        </p>
        <p className="mt-1 text-sm text-[#475569]">
          Account registration, wallet setup, and reward distribution are not
          connected to this preview.
        </p>
      </div>

      <Link
        href="/catalog"
        className="inline-flex w-full items-center justify-center rounded-full bg-[#F5B841] px-4 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-[#e6a81f]"
      >
        Explore sample lessons
      </Link>

      <p className="text-xs text-[#94A3B8]">
        No information entered here is sent to or stored by an account service.
      </p>
    </div>
  );
}

// ── Page shell ───────────────────────────────────────────────────────────────
export default function SignupPage() {
  const [step, setStep] = useState(1);

  // Step 1
  const [email, setEmail] = useState("");
  const [pin, setPin] = useState("");

  // Step 2
  const [interests, setInterests] = useState<string[]>([]);
  const [level, setLevel] = useState<Level | null>(null);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9FAFB] px-4 py-10 font-[Inter,system-ui,sans-serif]">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-6 flex items-center gap-2">
          <Image
            src="/assets/logo-icon.svg"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7"
          />
          <span className={`${syne.className} text-[18px] font-bold text-[#0F172A]`}>
            ZENTRA
          </span>
        </div>

        <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
          Interactive preview only. Do not enter real credentials; nothing is
          submitted or stored.
        </p>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
          {/* Progress */}
          <div className="mb-6">
            <ProgressBar step={step} />
            <p className="mt-2 text-[12px] text-[#94A3B8]">Step {step} of 3</p>
          </div>

          {step === 1 && (
            <StepCredentials
              email={email} setEmail={setEmail}
              pin={pin} setPin={setPin}
              onNext={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <StepInterests
              selected={interests} setSelected={setInterests}
              level={level} setLevel={setLevel}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <StepWelcome email={email} />
          )}
        </div>
      </div>
    </div>
  );
}
